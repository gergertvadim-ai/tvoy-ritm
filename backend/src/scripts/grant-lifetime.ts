import { pool } from '../db/pool.js';

/**
 * Выдаёт вечный оплаченный доступ PRO (lifetime) указанному пользователю.
 * Использование: node dist/scripts/grant-lifetime.js <user_email_или_vk_user_id>
 */
async function main(): Promise<void> {
  const target = (process.argv[2] || '').trim();
  if (!target) {
    console.error('Использование: node dist/scripts/grant-lifetime.js <email или vk_user_id>');
    process.exit(1);
  }

  let userId: string | null = null;
  if (target.includes('@')) {
    const r = await pool.query<{ id: string }>('SELECT id FROM users WHERE LOWER(email) = LOWER($1)', [target]);
    userId = r.rows[0]?.id || null;
  } else {
    const r = await pool.query<{ user_id: string }>(
      "SELECT user_id FROM user_identities WHERE provider = 'vkid' AND provider_user_id = $1",
      [target]
    );
    userId = r.rows[0]?.user_id || null;
  }

  if (!userId) {
    console.error(`Пользователь не найден: ${target}`);
    process.exit(1);
  }

  await pool.query(
    `INSERT INTO subscriptions (user_id, plan_id, status, provider, started_at, expires_at, updated_at)
     VALUES ($1, 'lifetime', 'active', 'system', NOW(), NULL, NOW())
     ON CONFLICT (user_id) DO UPDATE SET
       plan_id = 'lifetime',
       status = 'active',
       provider = 'system',
       expires_at = NULL,
       updated_at = NOW()`,
    [userId]
  );

  console.log(`[grant-lifetime] выдан постоянный оплаченный доступ PRO пользователю ${target} (${userId})`);
}

main()
  .then(async () => { await pool.end(); })
  .catch(async (err) => {
    console.error('[grant-lifetime] ошибка:', err);
    await pool.end();
    process.exit(1);
  });
