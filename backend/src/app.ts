import Fastify from 'fastify';
import cors from '@fastify/cors';
import helmet from '@fastify/helmet';
import rateLimit from '@fastify/rate-limit';
import { env } from './config/env.js';
import { registerAuthRoutes } from './modules/auth.routes.js';
import { registerAccountRoutes } from './modules/account.routes.js';
import { registerWorkoutRoutes } from './modules/workouts.routes.js';
import { registerBillingAndLegalRoutes } from './modules/billing.routes.js';
import { registerAdminRoutes } from './modules/admin.routes.js';
import { recordRequestMetric } from './lib/alerts.js';
import { pool } from './db/pool.js';

export async function buildApp() {
  const app = Fastify({
    trustProxy: true,
    logger: {
      level: env.isProd ? 'info' : 'debug'
    }
  });

  await app.register(helmet, {
    contentSecurityPolicy: {
      directives: {
        defaultSrc: ["'none'"],
        frameAncestors: ["'none'"]
      }
    }
  });

  await app.register(cors, {
    origin: (origin, cb) => {
      if (!origin) return cb(null, true);
      if (env.allowedOrigins.includes(origin) || (!env.isProd && origin.startsWith('http://localhost'))) {
        return cb(null, true);
      }
      return cb(new Error('Origin not allowed by CORS'), false);
    },
    credentials: true
  });

  await app.register(rateLimit, {
    max: 120,
    timeWindow: '1 minute'
  });

  app.addHook('onResponse', async (req, reply) => {
    if (req.url.split('?')[0] === '/health') return;
    const elapsed = typeof reply.elapsedTime === 'number' ? reply.elapsedTime : 0;
    recordRequestMetric(reply.statusCode, elapsed);
  });

  app.get('/health', async (_req, reply) => {
    const started = Date.now();
    try {
      await pool.query('SELECT 1');
      return reply.send({
        status: 'ok',
        db: 'ok',
        dbLatencyMs: Date.now() - started,
        service: 'tvoy-ritm-backend',
        timestamp: new Date().toISOString()
      });
    } catch (_) {
      return reply.code(503).send({
        status: 'degraded',
        db: 'error',
        dbLatencyMs: Date.now() - started,
        service: 'tvoy-ritm-backend',
        timestamp: new Date().toISOString()
      });
    }
  });

  // Российский HTTPS-мост для возврата из VK ID обратно в Android-приложение (без Netlify!)
  app.get('/auth/vk', async (req, reply) => {
    const q = (req.query || {}) as Record<string, string | undefined>;
    const qs = new URLSearchParams();
    if (q.code) qs.set('code', q.code);
    if (q.device_id) qs.set('device_id', q.device_id);
    if (q.state) qs.set('state', q.state);
    if (q.error) qs.set('error', q.error);
    const isAdminFlow = Boolean(q.state && q.state.startsWith('admin_'));
    const deepLink = isAdminFlow
      ? `https://gergertvadim-ai.github.io/tvoy-ritm/admin/${qs.toString() ? `?${qs.toString()}` : ''}`
      : `ru.tvoyritm.app://auth/vk${qs.toString() ? `?${qs.toString()}` : ''}`;
    const safeHref = deepLink
      .replace(/&/g, '&amp;')
      .replace(/"/g, '&quot;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;');
    reply
      .header('Content-Type', 'text/html; charset=utf-8')
      .header('Content-Security-Policy', "default-src 'none'; style-src 'unsafe-inline'; base-uri 'none'");
    return reply.send(`<!DOCTYPE html>
<html lang="ru">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <meta http-equiv="refresh" content="0;url=${safeHref}" />
  <title>ТВОЙ РИТМ — Вход выполнен</title>
  <style>
    body{margin:0;min-height:100vh;display:flex;align-items:center;justify-content:center;background:#0B0D10;color:#F5F7FA;font-family:-apple-system,Segoe UI,Roboto,sans-serif;text-align:center;padding:24px;}
    .card{max-width:360px;background:#171C26;border:1px solid rgba(200,255,0,.3);border-radius:20px;padding:24px;}
    h1{font-size:20px;margin:0 0 10px;}
    p{font-size:14px;color:#9AA4B5;margin:0 0 18px;}
    a{display:inline-block;background:#C8FF00;color:#0B0D10;text-decoration:none;font-weight:800;padding:12px 20px;border-radius:12px;}
  </style>
</head>
<body>
  <div class="card">
    <h1>Возвращаемся в «ТВОЙ РИТМ»</h1>
    <p>Если приложение не открылось автоматически, нажмите кнопку ниже:</p>
    <a href="${safeHref}">Открыть приложение</a>
  </div>
</body>
</html>`);
  });

  await app.register(
    async (api) => {
      await registerAuthRoutes(api);
      await registerAccountRoutes(api);
      await registerWorkoutRoutes(api);
      await registerBillingAndLegalRoutes(api);
      await registerAdminRoutes(api);
    },
    { prefix: '/api/v1' }
  );

  return app;
}
