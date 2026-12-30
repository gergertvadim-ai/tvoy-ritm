import { assertProdEnv, env } from './config/env.js';
import { pool } from './db/pool.js';
import { buildApp } from './app.js';
import { runHealthSample } from './lib/alerts.js';

async function start(): Promise<void> {
  assertProdEnv();
  const app = await buildApp();

  // Фоновый сбор метрик доступности каждые 5 минут (письма шлёт ТОЛЬКО при сбое!)
  void runHealthSample().catch(() => {});
  const monitorTimer = setInterval(() => {
    void runHealthSample().catch(() => {});
  }, 5 * 60_000);
  if (typeof monitorTimer.unref === 'function') monitorTimer.unref();

  const shutdown = async () => {
    clearInterval(monitorTimer);
    await app.close();
    await pool.end();
    process.exit(0);
  };
  process.on('SIGINT', shutdown);
  process.on('SIGTERM', shutdown);

  await app.listen({ port: env.port, host: env.host });
  app.log.info(`API «ТВОЙ РИТМ» запущено на http://${env.host}:${env.port}`);
}

start().catch((err) => {
  console.error('[server] ошибка запуска:', err);
  process.exit(1);
});
