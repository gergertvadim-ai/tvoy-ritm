import type { FastifyInstance, FastifyReply, FastifyRequest } from 'fastify';
import { z } from 'zod';
import { env } from '../config/env.js';
import { pool, withTx } from '../db/pool.js';
import { requireAuth } from '../lib/auth.js';
import {
  getLiveStats,
  getMemoryHealthSamples,
  isSmtpConfigured,
  runHealthSample,
  sendAlertEmail
} from '../lib/alerts.js';

const grantSchema = z.object({
  userId: z.string().uuid(),
  planId: z.enum(['trial', 'monthly_299', 'yearly_1490', 'lifetime'])
});

const PLAN_DAYS: Record<string, number | null> = {
  monthly_299: 30,
  yearly_1490: 365,
  lifetime: null
};

async function requireAdmin(req: FastifyRequest, reply: FastifyReply): Promise<void> {
  await requireAuth(req, reply);
  if (reply.sent) return;

  if (env.adminEmails.length === 0 && env.adminVkIds.length === 0) {
    reply.code(403).send({
      error: 'admin_not_configured',
      message: 'На сервере не настроены ADMIN_EMAILS / ADMIN_VK_IDS'
    });
    return;
  }

  const userRes = await pool.query<{ email: string | null; vk_ids: string[] }>(
    `SELECT u.email,
            COALESCE(
              ARRAY_AGG(ui.provider_user_id) FILTER (WHERE ui.provider = 'vkid'),
              ARRAY[]::text[]
            ) AS vk_ids
     FROM users u
     LEFT JOIN user_identities ui ON ui.user_id = u.id
     WHERE u.id = $1
     GROUP BY u.id, u.email
     LIMIT 1`,
    [req.authUser!.id]
  );

  const row = userRes.rows[0];
  const email = (row?.email || '').trim().toLowerCase();
  const vkIds = Array.isArray(row?.vk_ids) ? row.vk_ids : [];

  const allowedByEmail = Boolean(email && env.adminEmails.includes(email));
  const allowedByVk = vkIds.some((id) => env.adminVkIds.includes(String(id)));

  if (!allowedByEmail && !allowedByVk) {
    req.log.warn({ userId: req.authUser!.id, ip: req.ip }, 'Admin access denied');
    reply.code(403).send({ error: 'forbidden', message: 'Доступ запрещён' });
  }
}

export async function registerAdminRoutes(app: FastifyInstance): Promise<void> {
  // Сводка + данные для графиков (7 или 30 дней)
  app.get('/admin/overview', { preHandler: [requireAdmin] }, async (req, reply) => {
    const q = (req.query || {}) as { days?: string };
    const days = q.days === '30' ? 30 : 7;

    const [
      totalsRes,
      newUsersRes,
      activeSubsRes,
      revenueRes,
      usersSeriesRes,
      workoutsSeriesRes,
      revenueSeriesRes
    ] = await Promise.all([
      pool.query<{ total_users: string; total_workouts: string }>(
        `SELECT
           (SELECT COUNT(*)::text FROM users) AS total_users,
           (SELECT COUNT(*)::text FROM workouts) AS total_workouts`
      ),
      pool.query<{ cnt: string }>(
        `SELECT COUNT(*)::text AS cnt FROM users WHERE created_at >= NOW() - ($1::int * INTERVAL '1 day')`,
        [days]
      ),
      pool.query<{ cnt: string }>(
        `SELECT COUNT(*)::text AS cnt FROM subscriptions
         WHERE status = 'active'
           AND (plan_id = 'lifetime' OR expires_at IS NULL OR expires_at > NOW())`
      ),
      pool.query<{ total_rub: string; paid_count: string }>(
        `SELECT
           COALESCE(SUM(CASE
             WHEN (payload_json->'amount'->>'value') ~ '^[0-9]+(\\.[0-9]+)?$'
               THEN (payload_json->'amount'->>'value')::numeric
             WHEN plan_id = 'monthly_299' THEN 299
             WHEN plan_id = 'yearly_1490' THEN 1490
             WHEN plan_id = 'lifetime' THEN 3490
             ELSE 0
           END), 0)::text AS total_rub,
           COUNT(*)::text AS paid_count
         FROM payment_events
         WHERE verified = TRUE`
      ),
      pool.query<{ day: string; cnt: string }>(
        `SELECT to_char(d::date, 'YYYY-MM-DD') AS day, COUNT(u.id)::text AS cnt
         FROM generate_series(CURRENT_DATE - ($1::int - 1), CURRENT_DATE, INTERVAL '1 day') AS d
         LEFT JOIN users u ON u.created_at::date = d::date
         GROUP BY d
         ORDER BY d ASC`,
        [days]
      ),
      pool.query<{ day: string; cnt: string }>(
        `SELECT to_char(d::date, 'YYYY-MM-DD') AS day, COUNT(w.id)::text AS cnt
         FROM generate_series(CURRENT_DATE - ($1::int - 1), CURRENT_DATE, INTERVAL '1 day') AS d
         LEFT JOIN workouts w ON w.created_at::date = d::date
         GROUP BY d
         ORDER BY d ASC`,
        [days]
      ),
      pool.query<{ day: string; rub: string }>(
        `SELECT to_char(d::date, 'YYYY-MM-DD') AS day,
                COALESCE(SUM(CASE
                  WHEN p.verified = TRUE AND (p.payload_json->'amount'->>'value') ~ '^[0-9]+(\\.[0-9]+)?$'
                    THEN (p.payload_json->'amount'->>'value')::numeric
                  WHEN p.verified = TRUE AND p.plan_id = 'monthly_299' THEN 299
                  WHEN p.verified = TRUE AND p.plan_id = 'yearly_1490' THEN 1490
                  WHEN p.verified = TRUE AND p.plan_id = 'lifetime' THEN 3490
                  ELSE 0
                END), 0)::text AS rub
         FROM generate_series(CURRENT_DATE - ($1::int - 1), CURRENT_DATE, INTERVAL '1 day') AS d
         LEFT JOIN payment_events p ON p.processed_at::date = d::date
         GROUP BY d
         ORDER BY d ASC`,
        [days]
      )
    ]);

    return reply.send({
      days,
      kpis: {
        totalUsers: Number(totalsRes.rows[0]?.total_users || 0),
        newUsers: Number(newUsersRes.rows[0]?.cnt || 0),
        totalWorkouts: Number(totalsRes.rows[0]?.total_workouts || 0),
        activePro: Number(activeSubsRes.rows[0]?.cnt || 0),
        revenueRub: Math.round(Number(revenueRes.rows[0]?.total_rub || 0)),
        paidCount: Number(revenueRes.rows[0]?.paid_count || 0)
      },
      series: {
        users: usersSeriesRes.rows.map((r) => ({ day: r.day, value: Number(r.cnt) })),
        workouts: workoutsSeriesRes.rows.map((r) => ({ day: r.day, value: Number(r.cnt) })),
        revenue: revenueSeriesRes.rows.map((r) => ({ day: r.day, value: Math.round(Number(r.rub)) }))
      },
      system: {
        ...getLiveStats(),
        yookassaConfigured: Boolean(env.yookassaShopId && env.yookassaSecretKey),
        smtpConfigured: isSmtpConfigured(),
        alertEmailTo: env.alertEmailTo
      }
    });
  });

  // История доступности сервера для графиков (до 24–168 часов)
  app.get('/admin/health-history', { preHandler: [requireAdmin] }, async (req, reply) => {
    const q = (req.query || {}) as { hours?: string };
    const hours = Math.min(168, Math.max(1, Number(q.hours || 24) || 24));

    try {
      const { rows } = await pool.query<{
        checked_at: Date;
        db_ok: boolean;
        db_latency_ms: number;
        avg_api_latency_ms: number;
        requests_count: number;
        errors_5xx: number;
        rss_mb: number;
      }>(
        `SELECT checked_at, db_ok, db_latency_ms, avg_api_latency_ms, requests_count, errors_5xx, rss_mb
         FROM health_samples
         WHERE checked_at >= NOW() - ($1::int * INTERVAL '1 hour')
         ORDER BY checked_at ASC
         LIMIT 500`,
        [hours]
      );
      if (rows.length > 0) {
        return reply.send({
          source: 'db',
          samples: rows.map((r) => ({
            checkedAt: r.checked_at.toISOString(),
            dbOk: r.db_ok,
            dbLatencyMs: r.db_latency_ms,
            avgApiLatencyMs: r.avg_api_latency_ms,
            requestsCount: r.requests_count,
            errors5xx: r.errors_5xx,
            rssMb: r.rss_mb
          }))
        });
      }
    } catch (_) {
      // Если таблица ещё не мигрирована — отдаём данные из памяти
    }

    const mem = getMemoryHealthSamples();
    return reply.send({ source: 'memory', samples: mem });
  });

  // Поиск пользователей (без лишних чувствительных данных)
  app.get('/admin/users', { preHandler: [requireAdmin] }, async (req, reply) => {
    const q = (req.query || {}) as { q?: string; limit?: string };
    const search = (q.q || '').trim().toLowerCase().replace(/[\\%_]/g, '\\$&');
    const limit = Math.min(100, Math.max(1, Number(q.limit || 30) || 30));

    const { rows } = await pool.query<{
      id: string;
      email: string | null;
      display_name: string | null;
      created_at: Date;
      plan_id: string | null;
      sub_status: string | null;
      expires_at: Date | null;
      workouts_count: string;
    }>(
      `SELECT u.id,
              u.email,
              p.display_name,
              u.created_at,
              s.plan_id,
              s.status AS sub_status,
              s.expires_at,
              (SELECT COUNT(*)::text FROM workouts w WHERE w.user_id = u.id) AS workouts_count
       FROM users u
       LEFT JOIN user_profiles p ON p.user_id = u.id
       LEFT JOIN subscriptions s ON s.user_id = u.id
       WHERE ($1 = '' OR LOWER(COALESCE(u.email, '')) LIKE '%' || $1 || '%' ESCAPE '\\'
                      OR LOWER(COALESCE(p.display_name, '')) LIKE '%' || $1 || '%' ESCAPE '\\')
       ORDER BY u.created_at DESC
       LIMIT $2`,
      [search, limit]
    );

    return reply.send({
      users: rows.map((r) => ({
        id: r.id,
        email: r.email || '— (VK ID)',
        displayName: r.display_name || '—',
        createdAt: r.created_at.toISOString(),
        planId: r.plan_id || 'trial',
        status: r.sub_status || 'trial',
        expiresAt: r.expires_at ? r.expires_at.toISOString() : null,
        workoutsCount: Number(r.workouts_count || 0)
      }))
    });
  });

  // Выдача/сброс PRO-доступа вручную (для модератора RuStore, блогеров, поддержки)
  app.post('/admin/subscriptions/grant', { preHandler: [requireAdmin] }, async (req, reply) => {
    const parsed = grantSchema.safeParse(req.body);
    if (!parsed.success) {
      return reply.code(400).send({ error: 'validation_error', details: parsed.error.flatten() });
    }
    const { userId, planId } = parsed.data;
    const adminId = req.authUser!.id;

    // Проверяем существование пользователя до транзакции (404 вместо 500)
    const existsRes = await pool.query('SELECT 1 FROM users WHERE id = $1 LIMIT 1', [userId]);
    if (existsRes.rowCount === 0) {
      return reply.code(404).send({ error: 'user_not_found', message: 'Пользователь не найден' });
    }

    const updated = await withTx(async (client) => {
      if (planId === 'trial') {
        const res = await client.query(
          `INSERT INTO subscriptions (user_id, plan_id, status, provider, started_at, expires_at, updated_at)
           VALUES ($1, 'trial', 'trial', 'system', NOW(), NULL, NOW())
           ON CONFLICT (user_id) DO UPDATE SET
             plan_id = 'trial',
             status = 'trial',
             provider = 'system',
             expires_at = NULL,
             updated_at = NOW()
           RETURNING user_id, plan_id, status, expires_at`,
          [userId]
        );
        return res.rows[0];
      }
      const days = PLAN_DAYS[planId];
      const expiresAt = days === null ? null : new Date(Date.now() + days * 86_400_000);
      const res = await client.query(
        `INSERT INTO subscriptions (user_id, plan_id, status, provider, started_at, expires_at, updated_at)
         VALUES ($1, $2, 'active', 'system', NOW(), $3, NOW())
         ON CONFLICT (user_id) DO UPDATE SET
           plan_id = EXCLUDED.plan_id,
           status = 'active',
           provider = 'system',
           expires_at = EXCLUDED.expires_at,
           updated_at = NOW()
         RETURNING user_id, plan_id, status, expires_at`,
        [userId, planId, expiresAt]
      );
      return res.rows[0];
    });

    // Аудит пишем вне основной транзакции, чтобы отсутствие таблицы миграции 003 не откатывало подписку
    await pool
      .query(
        `INSERT INTO admin_audit_logs (admin_user_id, action, target_user_id, details_json)
         VALUES ($1, 'grant_subscription', $2, $3::jsonb)`,
        [adminId, userId, JSON.stringify({ planId })]
      )
      .catch(() => {});

    return reply.send({ ok: true, subscription: updated });
  });

  // Журнал последних платежей
  app.get('/admin/payments', { preHandler: [requireAdmin] }, async (req, reply) => {
    const q = (req.query || {}) as { limit?: string };
    const limit = Math.min(100, Math.max(1, Number(q.limit || 30) || 30));

    const { rows } = await pool.query<{
      external_payment_id: string;
      provider: string;
      plan_id: string | null;
      verified: boolean;
      payload_json: Record<string, unknown>;
      processed_at: Date;
      email: string | null;
    }>(
      `SELECT p.external_payment_id, p.provider, p.plan_id, p.verified, p.payload_json, p.processed_at, u.email
       FROM payment_events p
       LEFT JOIN users u ON u.id = p.user_id
       ORDER BY p.processed_at DESC
       LIMIT $1`,
      [limit]
    );

    return reply.send({
      payments: rows.map((r) => {
        const amtObj = r.payload_json && (r.payload_json as { amount?: { value?: string } }).amount;
        const amountStr =
          typeof amtObj === 'string'
            ? amtObj
            : amtObj && typeof amtObj.value === 'string'
              ? amtObj.value
              : r.plan_id === 'monthly_299'
                ? '299.00'
                : r.plan_id === 'yearly_1490'
                  ? '1490.00'
                  : r.plan_id === 'lifetime'
                    ? '3490.00'
                    : '—';
        return {
          id: r.external_payment_id,
          provider: r.provider,
          planId: r.plan_id || '—',
          verified: r.verified,
          amount: amountStr,
          email: r.email || '—',
          processedAt: r.processed_at.toISOString()
        };
      })
    });
  });

  // Отправка 1 тестового письма-алерта для проверки SMTP (жёсткий лимит 3 в минуту)
  app.post(
    '/admin/alerts/test',
    {
      config: { rateLimit: { max: 3, timeWindow: '1 minute' } },
      preHandler: [requireAdmin]
    },
    async (_req, reply) => {
    if (!isSmtpConfigured()) {
      return reply.code(400).send({
        error: 'smtp_not_configured',
        message: 'Не настроены переменные SMTP_HOST / SMTP_USER / SMTP_PASS на сервере.'
      });
    }
    const ok = await sendAlertEmail(
      '✅ ТВОЙ РИТМ: тестовый алерт мониторинга',
      `Проверка связи прошла успешно!\nВремя: ${new Date().toISOString()}\nВ дальнейшем письма будут приходить ТОЛЬКО при сбоях (падение БД или всплеск ошибок 5xx).`
    );
    if (!ok) {
      return reply.code(502).send({ error: 'smtp_send_failed', message: 'Не удалось отправить письмо через SMTP.' });
    }
    return reply.send({ ok: true, sentTo: env.alertEmailTo });
  });
}
