import type { FastifyInstance } from 'fastify';
import { z } from 'zod';
import { env } from '../config/env.js';
import { pool, withTx } from '../db/pool.js';
import { hashPassword, randomToken, sha256, signJwt, verifyPassword } from '../lib/crypto.js';
import { exchangeVkIdCode } from '../lib/vkid.js';

const consentsSchema = z.object({
  privacyAccepted: z.literal(true),
  termsAccepted: z.literal(true),
  medicalAccepted: z.literal(true)
});

const vkidSchema = z.object({
  code: z.string().min(4),
  codeVerifier: z.string().min(20),
  deviceId: z.string().min(1),
  redirectUri: z.string().min(5),
  deviceInfo: z.string().max(120).optional(),
  consents: consentsSchema.optional()
});

const registerSchema = z.object({
  email: z.string().email().max(160),
  password: z.string().min(8).max(128),
  displayName: z.string().min(1).max(60).optional(),
  deviceInfo: z.string().max(120).optional(),
  consents: consentsSchema
});

const loginSchema = z.object({
  email: z.string().email().max(160),
  password: z.string().min(1).max(128),
  deviceInfo: z.string().max(120).optional()
});

const refreshSchema = z.object({
  refreshToken: z.string().min(20),
  deviceInfo: z.string().max(120).optional()
});

async function issueSession(userId: string, role: string, deviceInfo?: string) {
  const accessToken = signJwt({ sub: userId, role, typ: 'access' }, env.jwtAccessSecret, env.jwtAccessTtlSec);
  const refreshToken = randomToken(48);
  const refreshHash = sha256(refreshToken);
  const expiresAt = new Date(Date.now() + env.jwtRefreshTtlDays * 86_400_000);

  await pool.query(
    `INSERT INTO auth_sessions (user_id, refresh_token_hash, device_info, expires_at)
     VALUES ($1, $2, $3, $4)`,
    [userId, refreshHash, deviceInfo || null, expiresAt]
  );

  return { accessToken, refreshToken, expiresInSec: env.jwtAccessTtlSec };
}

export async function registerAuthRoutes(app: FastifyInstance): Promise<void> {
  // Основной вход через VK ID (OAuth 2.1 + PKCE, соответствие 149-ФЗ)
  app.post(
    '/auth/vkid/exchange',
    { config: { rateLimit: { max: 10, timeWindow: '1 minute' } } },
    async (req, reply) => {
    const parsed = vkidSchema.safeParse(req.body);
    if (!parsed.success) {
      return reply.code(400).send({ error: 'validation_error', details: parsed.error.flatten() });
    }

    let vkUser;
    try {
      vkUser = await exchangeVkIdCode(parsed.data);
    } catch (err) {
      req.log.warn({ err }, 'VK ID exchange failed');
      return reply.code(401).send({
        error: 'vkid_failed',
        message: err instanceof Error ? err.message : 'Не удалось войти через VK ID'
      });
    }

    const result = await withTx(async (client) => {
      const existing = await client.query<{ user_id: string; role: string }>(
        `SELECT ui.user_id, u.role
         FROM user_identities ui
         JOIN users u ON u.id = ui.user_id
         WHERE ui.provider = 'vkid' AND ui.provider_user_id = $1`,
        [vkUser.providerUserId]
      );

      if (existing.rows.length > 0) {
        const userId = existing.rows[0].user_id;
        await client.query('UPDATE users SET last_login_at = NOW() WHERE id = $1', [userId]);
        return { userId, role: existing.rows[0].role, isNew: false };
      }

      if (!parsed.data.consents) {
        return { needsConsent: true as const };
      }

      const safeEmail = vkUser.email ? vkUser.email.toLowerCase() : null;
      const newUser = await client.query<{ id: string; role: string }>(
        `INSERT INTO users (
          email, role, privacy_accepted_at, terms_accepted_at, medical_disclaimer_accepted_at,
          legal_doc_version, last_login_at
        ) VALUES ($1, 'user', NOW(), NOW(), NOW(), $2, NOW())
        RETURNING id, role`,
        [safeEmail, env.legal.version]
      );
      const userId = newUser.rows[0].id;

      await client.query(
        `INSERT INTO user_identities (user_id, provider, provider_user_id, email)
         VALUES ($1, 'vkid', $2, $3)`,
        [userId, vkUser.providerUserId, safeEmail]
      );

      await client.query(
        `INSERT INTO user_profiles (user_id, display_name, gender, onboarding_done)
         VALUES ($1, $2, $3, FALSE)`,
        [userId, vkUser.firstName || 'Атлет', vkUser.gender || 'male']
      );

      const trialEnd = new Date(Date.now() + env.trialDays * 86_400_000);
      await client.query(
        `INSERT INTO subscriptions (user_id, plan_id, status, provider, expires_at)
         VALUES ($1, 'trial', 'trial', 'system', $2)`,
        [userId, trialEnd]
      );

      return { userId, role: newUser.rows[0].role, isNew: true };
    });

    if ('needsConsent' in result) {
      return reply.code(400).send({
        error: 'consent_required',
        message: 'Для регистрации нужно принять Политику, Оферту и отказ от мед. ответственности'
      });
    }

    const tokens = await issueSession(result.userId, result.role, parsed.data.deviceInfo);
    return reply.send({ ...tokens, isNew: result.isNew });
  });

  // Резервная регистрация по email + пароль (для пользователей без VK)
  app.post(
    '/auth/register',
    { config: { rateLimit: { max: 5, timeWindow: '1 minute' } } },
    async (req, reply) => {
    const parsed = registerSchema.safeParse(req.body);
    if (!parsed.success) {
      return reply.code(400).send({ error: 'validation_error', details: parsed.error.flatten() });
    }
    const email = parsed.data.email.trim().toLowerCase();
    const passwordHash = hashPassword(parsed.data.password);

    try {
      const created = await withTx(async (client) => {
        const res = await client.query<{ id: string; role: string }>(
          `INSERT INTO users (
            email, password_hash, role,
            privacy_accepted_at, terms_accepted_at, medical_disclaimer_accepted_at,
            legal_doc_version, last_login_at
          ) VALUES ($1,$2,'user',NOW(),NOW(),NOW(),$3,NOW())
          RETURNING id, role`,
          [email, passwordHash, env.legal.version]
        );
        const userId = res.rows[0].id;

        await client.query(
          `INSERT INTO user_profiles (user_id, display_name, onboarding_done)
           VALUES ($1, $2, FALSE)`,
          [userId, parsed.data.displayName || 'Атлет']
        );

        const trialEnd = new Date(Date.now() + env.trialDays * 86_400_000);
        await client.query(
          `INSERT INTO subscriptions (user_id, plan_id, status, provider, expires_at)
           VALUES ($1, 'trial', 'trial', 'system', $2)`,
          [userId, trialEnd]
        );

        return { userId, role: res.rows[0].role };
      });

      const tokens = await issueSession(created.userId, created.role, parsed.data.deviceInfo);
      return reply.code(201).send({ ...tokens, isNew: true });
    } catch (err: any) {
      if (err && err.code === '23505') {
        return reply.code(409).send({ error: 'email_exists', message: 'Такой email уже зарегистрирован' });
      }
      throw err;
    }
  });

  // Резервный вход по email + пароль (в т.ч. для тестового аккаунта модератора RuStore)
  app.post(
    '/auth/login',
    { config: { rateLimit: { max: 8, timeWindow: '1 minute' } } },
    async (req, reply) => {
    const parsed = loginSchema.safeParse(req.body);
    if (!parsed.success) {
      return reply.code(400).send({ error: 'validation_error', details: parsed.error.flatten() });
    }
    const email = parsed.data.email.trim().toLowerCase();
    const { rows } = await pool.query<{ id: string; role: string; password_hash: string | null }>(
      'SELECT id, role, password_hash FROM users WHERE email = $1',
      [email]
    );
    const user = rows[0];
    if (!user || !user.password_hash || !verifyPassword(parsed.data.password, user.password_hash)) {
      return reply.code(401).send({ error: 'invalid_credentials', message: 'Неверный email или пароль' });
    }

    await pool.query('UPDATE users SET last_login_at = NOW() WHERE id = $1', [user.id]);
    const tokens = await issueSession(user.id, user.role, parsed.data.deviceInfo);
    return reply.send(tokens);
  });

  // Ротация refresh token
  app.post(
    '/auth/refresh',
    { config: { rateLimit: { max: 15, timeWindow: '1 minute' } } },
    async (req, reply) => {
    const parsed = refreshSchema.safeParse(req.body);
    if (!parsed.success) {
      return reply.code(400).send({ error: 'validation_error' });
    }
    const hash = sha256(parsed.data.refreshToken);

    const rotated = await withTx(async (client) => {
      const { rows } = await client.query<{
        id: string;
        user_id: string;
        role: string;
        expires_at: string;
        revoked_at: string | null;
      }>(
        `SELECT s.id, s.user_id, u.role, s.expires_at, s.revoked_at
         FROM auth_sessions s
         JOIN users u ON u.id = s.user_id
         WHERE s.refresh_token_hash = $1`,
        [hash]
      );
      const sess = rows[0];
      if (!sess || sess.revoked_at || new Date(sess.expires_at).getTime() <= Date.now()) {
        return null;
      }

      await client.query('UPDATE auth_sessions SET revoked_at = NOW() WHERE id = $1', [sess.id]);
      const newRefresh = randomToken(48);
      const newHash = sha256(newRefresh);
      const expiresAt = new Date(Date.now() + env.jwtRefreshTtlDays * 86_400_000);
      await client.query(
        `INSERT INTO auth_sessions (user_id, refresh_token_hash, device_info, expires_at)
         VALUES ($1, $2, $3, $4)`,
        [sess.user_id, newHash, parsed.data.deviceInfo || null, expiresAt]
      );

      const accessToken = signJwt(
        { sub: sess.user_id, role: sess.role, typ: 'access' },
        env.jwtAccessSecret,
        env.jwtAccessTtlSec
      );
      return { accessToken, refreshToken: newRefresh, expiresInSec: env.jwtAccessTtlSec };
    });

    if (!rotated) {
      return reply.code(401).send({ error: 'invalid_refresh', message: 'Нужно войти заново' });
    }
    return reply.send(rotated);
  });

  app.post('/auth/logout', async (req, reply) => {
    const parsed = refreshSchema.safeParse(req.body);
    if (parsed.success) {
      await pool.query(
        'UPDATE auth_sessions SET revoked_at = NOW() WHERE refresh_token_hash = $1',
        [sha256(parsed.data.refreshToken)]
      );
    }
    return reply.send({ ok: true });
  });
}
