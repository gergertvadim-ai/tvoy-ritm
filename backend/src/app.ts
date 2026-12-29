import Fastify from 'fastify';
import cors from '@fastify/cors';
import helmet from '@fastify/helmet';
import rateLimit from '@fastify/rate-limit';
import { env } from './config/env.js';
import { registerAuthRoutes } from './modules/auth.routes.js';
import { registerAccountRoutes } from './modules/account.routes.js';
import { registerWorkoutRoutes } from './modules/workouts.routes.js';
import { registerBillingAndLegalRoutes } from './modules/billing.routes.js';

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

  app.get('/health', async () => ({
    status: 'ok',
    service: 'tvoy-ritm-backend',
    timestamp: new Date().toISOString()
  }));

  await app.register(
    async (api) => {
      await registerAuthRoutes(api);
      await registerAccountRoutes(api);
      await registerWorkoutRoutes(api);
      await registerBillingAndLegalRoutes(api);
    },
    { prefix: '/api/v1' }
  );

  return app;
}
