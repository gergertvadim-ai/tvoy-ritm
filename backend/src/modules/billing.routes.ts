import { createHash, timingSafeEqual } from 'node:crypto';
import type { FastifyInstance } from 'fastify';
import { z } from 'zod';
import { env } from '../config/env.js';
import { pool, withTx } from '../db/pool.js';
import { requireAuth } from '../lib/auth.js';

const adminMigrateSchema = z.object({
  target: z.enum(['vkid_single', 'email']),
  email: z.string().email().max(160).optional(),
  stage: z.number().int().min(1).max(3).optional(),
  stageWorkouts: z.number().int().min(0).max(12).optional(),
  dayIndex: z.number().int().min(0).max(2).optional(),
  workouts: z
    .array(
      z.object({
        clientUuid: z.string().uuid(),
        date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
        hour: z.number().int().min(0).max(23).default(12),
        title: z.string().max(160),
        stage: z.number().int().min(1).max(3).default(1),
        level: z.string().max(40).default('Опытный'),
        durationMin: z.number().int().min(0).max(300).default(30),
        kcal: z.number().int().min(0).max(5000).default(0),
        plannedKcal: z.number().int().min(0).max(5000).optional(),
        skippedCount: z.number().int().min(0).max(20).optional(),
        skippedNames: z.array(z.string().max(120)).optional()
      })
    )
    .max(500)
    .default([]),
  measurements: z
    .array(
      z.object({
        date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
        weight: z.number().positive().max(400).nullable().optional(),
        waist: z.number().positive().max(300).nullable().optional(),
        chest: z.number().positive().max(300).nullable().optional(),
        hips: z.number().positive().max(300).nullable().optional()
      })
    )
    .max(500)
    .default([])
});

function isValidAdminKey(provided: unknown, expected: string): boolean {
  if (typeof provided !== 'string' || !provided || !expected) return false;
  const a = createHash('sha256').update(provided).digest();
  const b = createHash('sha256').update(expected).digest();
  return timingSafeEqual(a, b);
}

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

  // Временный защищённый эндпоинт для одноразового переноса из Supabase и выдачи lifetime PRO.
  // Полностью выключен (404), если переменная окружения ADMIN_MIGRATE_KEY не задана.
  app.post(
    '/admin/migrate-and-grant',
    { config: { rateLimit: { max: 5, timeWindow: '1 minute' } } },
    async (req, reply) => {
      const expectedKey = (process.env.ADMIN_MIGRATE_KEY || '').trim();
      if (!expectedKey) {
        return reply.code(404).send({ error: 'not_found' });
      }
      if (!isValidAdminKey(req.headers['x-admin-migrate-key'], expectedKey)) {
        return reply.code(401).send({ error: 'unauthorized' });
      }

      const parsed = adminMigrateSchema.safeParse(req.body);
      if (!parsed.success) {
        return reply.code(400).send({ error: 'validation_error', details: parsed.error.flatten() });
      }
      const d = parsed.data;

      let userRow: { id: string; email: string | null } | null = null;
      if (d.target === 'email') {
        if (!d.email) return reply.code(400).send({ error: 'email_required' });
        const r = await pool.query<{ id: string; email: string | null }>(
          'SELECT id, email FROM users WHERE LOWER(email) = LOWER($1) LIMIT 1',
          [d.email]
        );
        userRow = r.rows[0] || null;
      } else {
        const r = await pool.query<{ id: string; email: string | null }>(
          `SELECT u.id, u.email
           FROM user_identities ui
           JOIN users u ON u.id = ui.user_id
           WHERE ui.provider = 'vkid'
           ORDER BY u.created_at ASC
           LIMIT 1`
        );
        userRow = r.rows[0] || null;
      }

      if (!userRow) {
        return reply.code(404).send({ error: 'user_not_found' });
      }

      let importedWorkouts = 0;
      let importedMeasurements = 0;

      await withTx(async (client) => {
        await client.query(
          `INSERT INTO subscriptions (user_id, plan_id, status, provider, started_at, expires_at, updated_at)
           VALUES ($1, 'lifetime', 'active', 'system', NOW(), NULL, NOW())
           ON CONFLICT (user_id) DO UPDATE SET
             plan_id = 'lifetime',
             status = 'active',
             provider = 'system',
             expires_at = NULL,
             updated_at = NOW()`,
          [userRow!.id]
        );

        for (const w of d.workouts) {
          const res = await client.query(
            `INSERT INTO workouts (
              user_id, client_uuid, performed_date, performed_hour, title, goal, stage, level,
              duration_min, planned_kcal, burned_kcal, skipped_count, skipped_names
            ) VALUES ($1,$2,$3,$4,$5,'toning',$6,$7,$8,$9,$10,$11,$12)
            ON CONFLICT (user_id, client_uuid) DO NOTHING`,
            [
              userRow!.id,
              w.clientUuid,
              w.date,
              w.hour,
              w.title,
              w.stage,
              w.level,
              w.durationMin,
              w.plannedKcal ?? w.kcal,
              w.kcal,
              w.skippedCount || 0,
              JSON.stringify(w.skippedNames || [])
            ]
          );
          if (res.rowCount && res.rowCount > 0) importedWorkouts += 1;
        }

        for (const m of d.measurements) {
          const res = await client.query(
            `INSERT INTO measurements (user_id, measured_date, weight_kg, waist_cm, chest_cm, hips_cm)
             SELECT $1,$2,$3,$4,$5,$6
             WHERE NOT EXISTS (
               SELECT 1 FROM measurements
               WHERE user_id = $1
                 AND measured_date = $2
                 AND weight_kg IS NOT DISTINCT FROM $3
                 AND waist_cm IS NOT DISTINCT FROM $4
                 AND chest_cm IS NOT DISTINCT FROM $5
                 AND hips_cm IS NOT DISTINCT FROM $6
             )`,
            [userRow!.id, m.date, m.weight ?? null, m.waist ?? null, m.chest ?? null, m.hips ?? null]
          );
          if (res.rowCount && res.rowCount > 0) importedMeasurements += 1;
        }

        if (d.stage !== undefined || d.stageWorkouts !== undefined || d.dayIndex !== undefined) {
          await client.query(
            `UPDATE user_profiles
             SET stage = COALESCE($2, stage),
                 stage_workouts = COALESCE($3, stage_workouts),
                 day_index = COALESCE($4, day_index),
                 updated_at = NOW()
             WHERE user_id = $1`,
            [userRow!.id, d.stage ?? null, d.stageWorkouts ?? null, d.dayIndex ?? null]
          );
        }
      });

      const [wc, mc, sub] = await Promise.all([
        pool.query<{ cnt: string }>('SELECT COUNT(*)::text AS cnt FROM workouts WHERE user_id = $1', [userRow.id]),
        pool.query<{ cnt: string }>('SELECT COUNT(*)::text AS cnt FROM measurements WHERE user_id = $1', [userRow.id]),
        pool.query<{ plan_id: string; status: string }>('SELECT plan_id, status FROM subscriptions WHERE user_id = $1', [userRow.id])
      ]);

      return reply.send({
        ok: true,
        userId: userRow.id,
        email: userRow.email,
        subscription: sub.rows[0] || null,
        importedWorkouts,
        importedMeasurements,
        totalWorkouts: Number(wc.rows[0]?.cnt || 0),
        totalMeasurements: Number(mc.rows[0]?.cnt || 0)
      });
    }
  );
}
