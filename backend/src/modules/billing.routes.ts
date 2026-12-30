import type { FastifyInstance } from 'fastify';
import { z } from 'zod';
import { env } from '../config/env.js';
import { pool, withTx } from '../db/pool.js';
import { requireAuth } from '../lib/auth.js';

const verifyRustoreSchema = z.object({
  productId: z.enum(['monthly_299', 'yearly_1490', 'lifetime']),
  purchaseToken: z.string().min(8).max(512),
  orderId: z.string().min(4).max(160)
});

const PLAN_DAYS: Record<string, number | null> = {
  monthly_299: 30,
  yearly_1490: 365,
  lifetime: null
};

const FREE_TRIAL_WORKOUTS = 3;

export const TARIFFS = [
  { id: 'monthly_299', title: 'Месяц PRO', priceRub: 299, periodLabel: 'в месяц (~10 ₽/день)', badge: null },
  { id: 'yearly_1490', title: 'Год PRO', priceRub: 1490, periodLabel: 'в год (~124 ₽/мес)', badge: 'Хит · Выгода 58%' },
  { id: 'lifetime', title: 'Навсегда', priceRub: 3490, periodLabel: 'один раз', badge: 'Спеццена запуска' }
];

export async function registerBillingAndLegalRoutes(app: FastifyInstance): Promise<void> {
  // Публичные ссылки на юридические документы (требование RuStore и 152-ФЗ)
  app.get('/legal/docs', async (_req, reply) => {
    return reply.send({
      version: env.legal.version,
      privacyUrl: env.legal.privacyUrl,
      termsUrl: env.legal.termsUrl,
      medicalUrl: env.legal.medicalUrl
    });
  });

  app.get('/billing/tariffs', async (_req, reply) => {
    return reply.send({ trialWorkouts: FREE_TRIAL_WORKOUTS, tariffs: TARIFFS });
  });

  app.get('/billing/status', { preHandler: [requireAuth] }, async (req, reply) => {
    const [{ rows }, countRes] = await Promise.all([
      pool.query(
        'SELECT plan_id, status, provider, started_at, expires_at FROM subscriptions WHERE user_id = $1',
        [req.authUser!.id]
      ),
      pool.query<{ cnt: string }>('SELECT COUNT(*)::text AS cnt FROM workouts WHERE user_id = $1', [
        req.authUser!.id
      ])
    ]);
    const sub = rows[0];
    const workoutsCount = Number(countRes.rows[0]?.cnt || 0);
    const freeWorkoutsLeft = Math.max(0, FREE_TRIAL_WORKOUTS - workoutsCount);
    const now = Date.now();
    const hasPaidAccess = Boolean(
      sub &&
        (sub.plan_id === 'lifetime' ||
          (sub.status === 'active' && (!sub.expires_at || new Date(sub.expires_at).getTime() > now)))
    );
    const isProActive = hasPaidAccess || freeWorkoutsLeft > 0;

    return reply.send({
      planId: sub?.plan_id || 'trial',
      status: hasPaidAccess ? 'active' : freeWorkoutsLeft > 0 ? 'trial' : 'expired',
      expiresAt: sub?.expires_at || null,
      trialWorkouts: FREE_TRIAL_WORKOUTS,
      freeWorkoutsLeft,
      isProActive,
      tariffs: TARIFFS
    });
  });

  // Серверная проверка покупки RuStore Pay (идемпотентная через payment_events.external_payment_id)
  app.post('/billing/rustore/verify', { preHandler: [requireAuth] }, async (req, reply) => {
    const parsed = verifyRustoreSchema.safeParse(req.body);
    if (!parsed.success) {
      return reply.code(400).send({ error: 'validation_error', details: parsed.error.flatten() });
    }
    const userId = req.authUser!.id;
    const { productId, purchaseToken, orderId } = parsed.data;

    // В боевом режиме обязательно проверяем purchaseToken через RuStore Server API
    if (!env.rustorePayKeyId || !env.rustorePayPrivateKey) {
      return reply.code(503).send({
        error: 'billing_not_configured',
        message: 'Серверная проверка RuStore Pay ещё не настроена в .env'
      });
    }

    // Проверка на дубликат (идемпотентность)
    const existing = await pool.query(
      'SELECT verified FROM payment_events WHERE external_payment_id = $1',
      [orderId]
    );
    if (existing.rows.length > 0 && existing.rows[0].verified) {
      const subRes = await pool.query(
        'SELECT plan_id, status, expires_at FROM subscriptions WHERE user_id = $1',
        [userId]
      );
      return reply.send({ status: 'already_processed', subscription: subRes.rows[0] || null });
    }

    // Заглушка реального HTTP-вызова к public-api.rustore.ru (подключается после выдачи ключей в RuStore Console)
    // Никогда не доверяем клиентскому флагу без ответа сервера RuStore!
    const rustoreVerified = false;
    await pool.query(
      `INSERT INTO payment_events (provider, external_payment_id, user_id, plan_id, payload_json, verified)
       VALUES ('rustore', $1, $2, $3, $4::jsonb, $5)
       ON CONFLICT (external_payment_id) DO NOTHING`,
      [orderId, userId, productId, JSON.stringify({ productId, tokenTail: purchaseToken.slice(-8) }), rustoreVerified]
    );

    if (!rustoreVerified) {
      return reply.code(501).send({
        error: 'rustore_api_pending',
        message: 'Адаптер RuStore Pay ждёт ключей из RuStore Console для финальной подписи JWE/JWT запроса'
      });
    }

    const days = PLAN_DAYS[productId];
    const updated = await withTx(async (client) => {
      const expiresAt = days === null ? null : new Date(Date.now() + days * 86_400_000);
      const res = await client.query(
        `INSERT INTO subscriptions (user_id, plan_id, status, provider, started_at, expires_at, updated_at)
         VALUES ($1, $2, 'active', 'rustore', NOW(), $3, NOW())
         ON CONFLICT (user_id) DO UPDATE SET
           plan_id = EXCLUDED.plan_id,
           status = 'active',
           provider = 'rustore',
           expires_at = EXCLUDED.expires_at,
           updated_at = NOW()
         RETURNING plan_id, status, expires_at`,
        [userId, productId, expiresAt]
      );
      return res.rows[0];
    });

    return reply.send({ status: 'activated', subscription: updated });
  });
}
