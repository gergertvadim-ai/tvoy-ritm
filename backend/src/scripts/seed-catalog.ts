import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { pool, withTx } from '../db/pool.js';
import { DEFAULT_ACHIEVEMENT_DEFS } from '../lib/ach.js';
import type { ExtractedCatalog } from './extract-catalog.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

function loadSeedData(): ExtractedCatalog {
  const candidates = [
    path.resolve(__dirname, '../db/seed-data.json'),
    path.resolve(process.cwd(), 'dist/db/seed-data.json'),
    path.resolve(process.cwd(), 'src/db/seed-data.json')
  ];
  for (const p of candidates) {
    if (fs.existsSync(p)) {
      return JSON.parse(fs.readFileSync(p, 'utf8')) as ExtractedCatalog;
    }
  }
  throw new Error('Файл seed-data.json не найден');
}

async function seedCatalog(): Promise<void> {
  const data = loadSeedData();
  const checksum = crypto
    .createHash('sha256')
    .update(JSON.stringify(data))
    .digest('hex')
    .slice(0, 16);

  // Пропускаем повторный сид, если та же версия каталога уже загружена
  const { rows: curVer } = await pool.query<{ checksum: string }>(
    'SELECT checksum FROM content_versions ORDER BY version DESC LIMIT 1'
  );
  if (curVer[0]?.checksum === checksum) {
    console.log(`[seed] каталог уже актуален (checksum=${checksum}), пропускаем`);
    return;
  }

  await withTx(async (client) => {
    for (const ex of data.exercises) {
      await client.query(
        `INSERT INTO exercises (
          id, name, gear, fallback_id, gender_focus, muscles,
          youtube_search_url, tips, is_timed, work_sec_by_level,
          kcal_per_set, kcal_per_min, alternatives, contra_tags, phases_svg, is_active
        ) VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13,$14,$15,true)
        ON CONFLICT (id) DO UPDATE SET
          name = EXCLUDED.name,
          gear = EXCLUDED.gear,
          fallback_id = EXCLUDED.fallback_id,
          gender_focus = EXCLUDED.gender_focus,
          muscles = EXCLUDED.muscles,
          youtube_search_url = EXCLUDED.youtube_search_url,
          tips = EXCLUDED.tips,
          is_timed = EXCLUDED.is_timed,
          work_sec_by_level = EXCLUDED.work_sec_by_level,
          kcal_per_set = EXCLUDED.kcal_per_set,
          kcal_per_min = EXCLUDED.kcal_per_min,
          alternatives = EXCLUDED.alternatives,
          contra_tags = EXCLUDED.contra_tags,
          phases_svg = EXCLUDED.phases_svg,
          is_active = true`,
        [
          ex.id,
          ex.name,
          JSON.stringify(ex.gear),
          ex.fallback_id,
          ex.gender_focus,
          JSON.stringify(ex.muscles),
          ex.youtube_search_url,
          ex.tips,
          ex.is_timed,
          ex.work_sec_by_level ? JSON.stringify(ex.work_sec_by_level) : null,
          ex.kcal_per_set,
          ex.kcal_per_min,
          JSON.stringify(ex.alternatives),
          JSON.stringify(ex.contra_tags || []),
          JSON.stringify(ex.phases_svg)
        ]
      );
    }

    for (const w of data.warmupSteps) {
      await client.query(
        `INSERT INTO warmup_steps (
          id, sort_order, name, duration_sec, muscles, tips, youtube_search_url, phases_svg
        ) VALUES ($1,$2,$3,$4,$5,$6,$7,$8)
        ON CONFLICT (id) DO UPDATE SET
          sort_order = EXCLUDED.sort_order,
          name = EXCLUDED.name,
          duration_sec = EXCLUDED.duration_sec,
          muscles = EXCLUDED.muscles,
          tips = EXCLUDED.tips,
          youtube_search_url = EXCLUDED.youtube_search_url,
          phases_svg = EXCLUDED.phases_svg`,
        [
          w.id,
          w.sort_order,
          w.name,
          w.duration_sec,
          JSON.stringify(w.muscles),
          w.tips,
          w.youtube_search_url,
          JSON.stringify(w.phases_svg)
        ]
      );
    }

    for (const p of data.programs) {
      await client.query(
        `INSERT INTO programs (gender, goal, stage, day_index, focus, exercise_ids, fallback_pool)
        VALUES ($1,$2,$3,$4,$5,$6,$7)
        ON CONFLICT (gender, goal, stage, day_index) DO UPDATE SET
          focus = EXCLUDED.focus,
          exercise_ids = EXCLUDED.exercise_ids,
          fallback_pool = EXCLUDED.fallback_pool`,
        [
          p.gender,
          p.goal,
          p.stage,
          p.day_index,
          p.focus,
          JSON.stringify(p.exercise_ids),
          JSON.stringify(p.fallback_pool)
        ]
      );
    }

    const insertPhrase = async (kind: string, gender: string, body: string) => {
      await client.query(
        `INSERT INTO phrases (kind, gender, body, is_active)
         VALUES ($1,$2,$3,true)
         ON CONFLICT (kind, gender, body) DO NOTHING`,
        [kind, gender, body]
      );
    };

    for (const body of data.phrases.start) await insertPhrase('start', 'all', body);
    for (const body of data.phrases.finishMale) await insertPhrase('finish', 'male', body);
    for (const body of data.phrases.finishFemale) await insertPhrase('finish', 'female', body);

    for (let i = 0; i < DEFAULT_ACHIEVEMENT_DEFS.length; i++) {
      const a = DEFAULT_ACHIEVEMENT_DEFS[i];
      await client.query(
        `INSERT INTO achievement_defs (id, title, description, metric_key, thresholds, unit, icon_key, sort_order)
         VALUES ($1,$2,$3,$4,$5,$6,$7,$8)
         ON CONFLICT (id) DO UPDATE SET
           title = EXCLUDED.title,
           description = EXCLUDED.description,
           metric_key = EXCLUDED.metric_key,
           thresholds = EXCLUDED.thresholds,
           unit = EXCLUDED.unit,
           icon_key = EXCLUDED.icon_key,
           sort_order = EXCLUDED.sort_order`,
        [a.id, a.title, a.description, a.metric_key, JSON.stringify(a.thresholds), a.unit, a.icon_key, i + 1]
      );
    }

    const { rows: verRows } = await client.query<{ max_v: number | null }>(
      'SELECT MAX(version) AS max_v FROM content_versions'
    );
    const nextVersion = (verRows[0]?.max_v || 0) + 1;
    await client.query(
      'INSERT INTO content_versions (version, checksum, notes) VALUES ($1,$2,$3)',
      [nextVersion, checksum, 'Автосид каталога из seed-data.json']
    );
  });

  console.log(
    `[seed] готово: упражнений=${data.exercises.length}, разминка=${data.warmupSteps.length}, программ=${data.programs.length}, фраз=${data.phrases.start.length + data.phrases.finishMale.length + data.phrases.finishFemale.length}`
  );
}

seedCatalog()
  .then(async () => {
    await pool.end();
  })
  .catch(async (err) => {
    console.error('[seed] ошибка:', err);
    await pool.end();
    process.exit(1);
  });
