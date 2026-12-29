import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { pool } from './pool.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function runMigrations(): Promise<void> {
  const migrationsDir = path.join(__dirname, 'migrations');
  const files = fs
    .readdirSync(migrationsDir)
    .filter((f) => f.endsWith('.sql'))
    .sort();

  await pool.query(`
    CREATE TABLE IF NOT EXISTS _schema_migrations (
      name TEXT PRIMARY KEY,
      applied_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    )
  `);

  for (const file of files) {
    const { rowCount } = await pool.query('SELECT 1 FROM _schema_migrations WHERE name = $1', [
      file
    ]);
    if (rowCount && rowCount > 0) {
      console.log(`[migrate] уже применена: ${file}`);
      continue;
    }
    const sql = fs.readFileSync(path.join(migrationsDir, file), 'utf8');
    await pool.query(sql);
    await pool.query('INSERT INTO _schema_migrations (name) VALUES ($1)', [file]);
    console.log(`[migrate] применена: ${file}`);
  }
}

runMigrations()
  .then(async () => {
    await pool.end();
    console.log('[migrate] готово');
  })
  .catch(async (err) => {
    console.error('[migrate] ошибка:', err);
    await pool.end();
    process.exit(1);
  });
