import tls from 'node:tls';
import { env } from '../config/env.js';
import { pool } from '../db/pool.js';

export interface HealthSample {
  checkedAt: string;
  dbOk: boolean;
  dbLatencyMs: number;
  avgApiLatencyMs: number;
  requestsCount: number;
  errors5xx: number;
  rssMb: number;
}

const MAX_MEMORY_SAMPLES = 288; // 24 часа при интервале 5 минут
const memorySamples: HealthSample[] = [];
const lastAlertAt = new Map<string, number>();

let windowRequests = 0;
let windowErrors5xx = 0;
let windowLatencySumMs = 0;
let prevDbOk: boolean | null = null;
let lastDbState: { ok: boolean; latencyMs: number; checkedAt: string } = {
  ok: true,
  latencyMs: 0,
  checkedAt: new Date().toISOString()
};

export function isSmtpConfigured(): boolean {
  return Boolean(env.smtp.host && env.smtp.user && env.smtp.pass && env.alertEmailTo);
}

export function getLiveStats() {
  return {
    dbOk: lastDbState.ok,
    dbLatencyMs: lastDbState.latencyMs,
    dbCheckedAt: lastDbState.checkedAt,
    requestsLastWindow: windowRequests,
    errors5xxLastWindow: windowErrors5xx,
    avgApiLatencyMs: windowRequests > 0 ? Math.round(windowLatencySumMs / windowRequests) : 0,
    rssMb: Math.round(process.memoryUsage().rss / (1024 * 1024)),
    uptimeSec: Math.round(process.uptime()),
    smtpConfigured: isSmtpConfigured()
  };
}

export function recordRequestMetric(statusCode: number, latencyMs: number): void {
  windowRequests += 1;
  windowLatencySumMs += Math.max(0, latencyMs);
  if (statusCode >= 500) {
    windowErrors5xx += 1;
  }
}

export function getMemoryHealthSamples(): HealthSample[] {
  return memorySamples.slice();
}

function encodeBase64Lines(str: string): string {
  const b64 = Buffer.from(str, 'utf8').toString('base64');
  return b64.match(/.{1,76}/g)?.join('\r\n') || b64;
}

function encodeMimeHeader(text: string): string {
  return `=?UTF-8?B?${Buffer.from(text, 'utf8').toString('base64')}?=`;
}

// Минимальный клиент SMTPS (порт 465, TLS) без внешних зависимостей
export async function sendAlertEmail(subject: string, bodyText: string): Promise<boolean> {
  if (!isSmtpConfigured()) {
    return false;
  }

  const { host, port, user, pass } = env.smtp;
  const to = env.alertEmailTo;
  if (/[\r\n]/.test(user) || /[\r\n]/.test(to)) {
    return false;
  }

  const message = [
    `From: ${encodeMimeHeader('ТВОЙ РИТМ Мониторинг')} <${user}>`,
    `To: <${to}>`,
    `Subject: ${encodeMimeHeader(subject)}`,
    'MIME-Version: 1.0',
    'Content-Type: text/plain; charset=UTF-8',
    'Content-Transfer-Encoding: base64',
    '',
    encodeBase64Lines(bodyText),
    ''
  ].join('\r\n');

  return new Promise((resolve) => {
    let settled = false;
    const done = (ok: boolean) => {
      if (settled) return;
      settled = true;
      try {
        socket.destroy();
      } catch (_) {}
      resolve(ok);
    };

    const socket = tls.connect({ host, port, servername: host });
    const deadline = setTimeout(() => done(false), 12_000);
    if (typeof deadline.unref === 'function') deadline.unref();
    socket.setTimeout(10_000, () => done(false));
    socket.on('error', () => done(false));
    socket.on('close', () => clearTimeout(deadline));

    let buffer = '';
    const waitFor = (expectedPrefix: string, next: () => void) => {
      const onData = (chunk: Buffer) => {
        buffer += chunk.toString('utf8');
        const lines = buffer.split('\r\n');
        // Ждём финальную строку ответа SMTP (например "250 OK", а не "250-...")
        const completeLines = lines.slice(0, -1);
        buffer = lines[lines.length - 1];
        for (const line of completeLines) {
          if (/^\d{3} /.test(line)) {
            socket.off('data', onData);
            if (!line.startsWith(expectedPrefix)) {
              done(false);
              return;
            }
            next();
            return;
          }
        }
      };
      socket.on('data', onData);
    };

    waitFor('220', () => {
      socket.write(`EHLO tvoy-ritm-backend\r\n`);
      waitFor('250', () => {
        socket.write('AUTH LOGIN\r\n');
        waitFor('334', () => {
          socket.write(`${Buffer.from(user, 'utf8').toString('base64')}\r\n`);
          waitFor('334', () => {
            socket.write(`${Buffer.from(pass, 'utf8').toString('base64')}\r\n`);
            waitFor('235', () => {
              socket.write(`MAIL FROM:<${user}>\r\n`);
              waitFor('250', () => {
                socket.write(`RCPT TO:<${to}>\r\n`);
                waitFor('250', () => {
                  socket.write('DATA\r\n');
                  waitFor('354', () => {
                    // dot-stuffing защита
                    const safeMsg = message.replace(/\r\n\./g, '\r\n..');
                    socket.write(`${safeMsg}\r\n.\r\n`);
                    waitFor('250', () => {
                      socket.write('QUIT\r\n');
                      socket.end();
                      done(true);
                    });
                  });
                });
              });
            });
          });
        });
      });
    });
  });
}

async function maybeSendAlert(key: string, subject: string, body: string): Promise<void> {
  const now = Date.now();
  const cooldownMs = Math.max(5, env.alertCooldownMin) * 60_000;
  const last = lastAlertAt.get(key) || 0;
  if (now - last < cooldownMs) return;
  const sent = await sendAlertEmail(subject, body).catch(() => false);
  if (sent) {
    lastAlertAt.set(key, now);
  }
}

export async function runHealthSample(): Promise<HealthSample> {
  const started = Date.now();
  let dbOk = false;
  let dbLatencyMs = 0;
  try {
    await pool.query('SELECT 1');
    dbOk = true;
    dbLatencyMs = Date.now() - started;
  } catch (err) {
    dbOk = false;
    dbLatencyMs = Date.now() - started;
    console.error('[monitor] DB health check failed:', err);
  }

  const reqCount = windowRequests;
  const err5xx = windowErrors5xx;
  const avgApiMs = reqCount > 0 ? Math.round(windowLatencySumMs / reqCount) : 0;
  windowRequests = 0;
  windowErrors5xx = 0;
  windowLatencySumMs = 0;

  const sample: HealthSample = {
    checkedAt: new Date().toISOString(),
    dbOk,
    dbLatencyMs,
    avgApiLatencyMs: avgApiMs,
    requestsCount: reqCount,
    errors5xx: err5xx,
    rssMb: Math.round(process.memoryUsage().rss / (1024 * 1024))
  };

  lastDbState = { ok: dbOk, latencyMs: dbLatencyMs, checkedAt: sample.checkedAt };
  memorySamples.push(sample);
  if (memorySamples.length > MAX_MEMORY_SAMPLES) {
    memorySamples.splice(0, memorySamples.length - MAX_MEMORY_SAMPLES);
  }

  if (dbOk) {
    try {
      await pool.query(
        `INSERT INTO health_samples (db_ok, db_latency_ms, avg_api_latency_ms, requests_count, errors_5xx, rss_mb)
         VALUES ($1, $2, $3, $4, $5, $6)`,
        [sample.dbOk, sample.dbLatencyMs, sample.avgApiLatencyMs, sample.requestsCount, sample.errors5xx, sample.rssMb]
      );
      // Автоочистка старых точек старше 30 дней
      await pool.query(`DELETE FROM health_samples WHERE checked_at < NOW() - INTERVAL '30 days'`);
    } catch (_) {
      // Если миграция 003 ещё не запущена — работаем на memorySamples без падения
    }
  }

  // АЛЕРТЫ ТОЛЬКО ПРИ ПОЛОМКЕ (без спама каждые 5 минут!)
  if (!dbOk) {
    await maybeSendAlert(
      'db_down',
      '🚨 ТВОЙ РИТМ: нет связи с базой данных!',
      `Время: ${sample.checkedAt}\nБаза данных PostgreSQL не отвечает на SELECT 1 (${dbLatencyMs} мс).\nОшибок 5xx за последние 5 мин: ${err5xx}\nПамять процесса: ${sample.rssMb} МБ.`
    );
  } else if (prevDbOk === false) {
    await maybeSendAlert(
      'db_recovered',
      '✅ ТВОЙ РИТМ: база данных снова работает',
      `Время: ${sample.checkedAt}\nСвязь с PostgreSQL восстановлена (${dbLatencyMs} мс).`
    );
  }

  if (err5xx >= env.alertErrorThreshold5xx) {
    await maybeSendAlert(
      'error_spike_5xx',
      `⚠️ ТВОЙ РИТМ: ${err5xx} ошибок сервера за 5 мин`,
      `Время: ${sample.checkedAt}\nЗа последние 5 минут зафиксировано ${err5xx} ошибок 5xx (порог: ${env.alertErrorThreshold5xx}).\nВсего запросов: ${reqCount}\nСреднее время ответа: ${avgApiMs} мс\nБД: ${dbOk ? 'OK' : 'ОШИБКА'} (${dbLatencyMs} мс).`
    );
  }

  prevDbOk = dbOk;
  return sample;
}
