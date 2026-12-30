import type { FastifyInstance } from 'fastify';
import { z } from 'zod';
import { pool, withTx } from '../db/pool.js';
import { requireAuth } from '../lib/auth.js';
import { computeAchievements } from '../lib/ach.js';
import {
  calcSetsPerExercise,
  estimateExerciseKcal,
  LEVEL_CONFIGS,
  type Gender,
  type GoalId,
  type Level
} from '../lib/kcal.js';

const WORKOUTS_PER_STAGE = 12;

const sessionLogItemSchema = z.object({
  id: z.string().min(1).max(80),
  replacedFrom: z.string().max(120).nullable().optional(),
  plannedSets: z.number().int().min(0).max(20),
  completedSets: z.number().int().min(0).max(20),
  completedSec: z.number().int().min(0).max(7200).optional(),
  skipped: z.boolean().default(false)
});

const completeWorkoutSchema = z.object({
  clientUuid: z.string().uuid(),
  performedDate: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
  performedHour: z.number().int().min(0).max(23),
  sessionLog: z.array(sessionLogItemSchema).min(1).max(20)
});

const migrateSchema = z.object({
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
    .max(1000)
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
    .max(1000)
    .default([])
});

const measurementSchema = z.object({
  measuredDate: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
  weightKg: z.number().positive().max(400).nullable().optional(),
  waistCm: z.number().positive().max(300).nullable().optional(),
  chestCm: z.number().positive().max(300).nullable().optional(),
  hipsCm: z.number().positive().max(300).nullable().optional()
});

function resolveWithInventory(
  startId: string,
  exMap: Map<string, any>,
  invSet: Set<string>,
  seen: Set<string>
) {
  let cur = exMap.get(startId);
  for (let depth = 0; depth < 4 && cur; depth++) {
    const gear: string[] = Array.isArray(cur.gear) ? cur.gear : ['bodyweight'];
    const hasGear = gear.includes('bodyweight') || gear.some((g) => invSet.has(g));
    if (hasGear && !seen.has(cur.id)) return cur;
    cur = cur.fallback_id ? exMap.get(cur.fallback_id) : undefined;
  }
  return cur || exMap.get(startId);
}

export async function registerWorkoutRoutes(app: FastifyInstance): Promise<void> {
  // Главная точка загрузки тонкого клиента: отдаёт профиль, подписку, план дня и (если нужно) contentPack
  app.get('/bootstrap', { preHandler: [requireAuth] }, async (req, reply) => {
    const userId = req.authUser!.id;
    const clientContentVersion = Number((req.query as { contentVersion?: string }).contentVersion || 0);

    const [profileRes, subRes, verRes, exRes, workoutHistoryRes, achDefsRes] = await Promise.all([
      pool.query('SELECT * FROM user_profiles WHERE user_id = $1', [userId]),
      pool.query('SELECT * FROM subscriptions WHERE user_id = $1', [userId]),
      pool.query<{ max_v: number | null }>('SELECT MAX(version) AS max_v FROM content_versions'),
      pool.query('SELECT * FROM exercises WHERE is_active = TRUE'),
      pool.query(
        `SELECT performed_date, performed_hour, burned_kcal, stage
         FROM workouts WHERE user_id = $1 ORDER BY performed_date ASC`,
        [userId]
      ),
      pool.query('SELECT * FROM achievement_defs ORDER BY sort_order ASC')
    ]);

    const profile = profileRes.rows[0];
    if (!profile) {
      return reply.code(404).send({ error: 'profile_not_found' });
    }

    const latestVersion = Number(verRes.rows[0]?.max_v || 1);
    const exMap = new Map<string, any>();
    exRes.rows.forEach((e) => exMap.set(e.id, e));

    const gender = (profile.gender === 'female' ? 'female' : 'male') as Gender;
    const goal = profile.goal as GoalId;
    const level = profile.level as Level;
    const stage = Number(profile.stage) || 1;
    const dayIndex = Number(profile.day_index) || 0;
    const invSet = new Set<string>(Array.isArray(profile.inventory) ? profile.inventory : ['bodyweight']);

    const progRes = await pool.query(
      `SELECT * FROM programs
       WHERE gender = $1 AND goal = $2 AND stage = $3 AND day_index = $4`,
      [gender, goal, stage, dayIndex]
    );
    const prog = progRes.rows[0];
    const candidateIds: string[] = prog
      ? [...(prog.exercise_ids || []), ...(prog.fallback_pool || [])]
      : [];

    const picked: any[] = [];
    const seen = new Set<string>();
    const targetCount = prog ? (prog.exercise_ids || []).length : 5;
    for (const id of candidateIds) {
      const resolved = resolveWithInventory(id, exMap, invSet, seen);
      if (resolved && !seen.has(resolved.id)) {
        seen.add(resolved.id);
        picked.push(resolved);
      }
      if (picked.length >= targetCount) break;
    }

    const setsPerExercise = calcSetsPerExercise(level, goal, stage);
    const lvlCfg = LEVEL_CONFIGS[level] || LEVEL_CONFIGS.experienced;
    const estDurationMin = Math.max(
      12,
      Math.round(picked.length * lvlCfg.minPerEx * (0.9 + stage * 0.08))
    );
    const estKcal = Math.max(
      40,
      Math.round(
        picked.reduce(
          (sum, ex) =>
            sum +
            estimateExerciseKcal(ex, {
              level,
              sets: setsPerExercise,
              gender,
              goalId: goal,
              stage
            }),
          0
        )
      )
    );

    const sub = subRes.rows[0];
    const nowMs = Date.now();
    const isProActive = Boolean(
      sub &&
        (sub.plan_id === 'lifetime' ||
          ((sub.status === 'active' || sub.status === 'trial') &&
            (!sub.expires_at || new Date(sub.expires_at).getTime() > nowMs)))
    );

    const achievements = computeAchievements(workoutHistoryRes.rows, achDefsRes.rows);
    const totalKcal = workoutHistoryRes.rows.reduce((s, w) => s + (Number(w.burned_kcal) || 0), 0);

    let contentPack: Record<string, unknown> | undefined;
    if (clientContentVersion < latestVersion) {
      const [warmupRes, phrasesRes] = await Promise.all([
        pool.query('SELECT * FROM warmup_steps ORDER BY sort_order ASC'),
        pool.query('SELECT kind, gender, body FROM phrases WHERE is_active = TRUE')
      ]);
      contentPack = {
        version: latestVersion,
        exercises: exRes.rows,
        warmupSteps: warmupRes.rows,
        phrases: phrasesRes.rows,
        achievements: achDefsRes.rows
      };
    }

    return reply.send({
      contentVersion: latestVersion,
      profile,
      subscription: {
        planId: sub?.plan_id || 'trial',
        status: isProActive ? sub?.status || 'trial' : 'expired',
        expiresAt: sub?.expires_at || null,
        isProActive
      },
      todayWorkout: {
        stage,
        dayIndex,
        dayNumber: dayIndex + 1,
        focus: prog?.focus || 'Тренировка дня',
        title: `День ${dayIndex + 1} · ${prog?.focus || 'Тренировка дня'}`,
        setsPerExercise,
        estDurationMin,
        estKcal,
        exerciseIds: picked.map((e) => e.id)
      },
      stats: {
        totalWorkouts: workoutHistoryRes.rows.length,
        totalKcal
      },
      achievements,
      ...(contentPack ? { contentPack } : {})
    });
  });

  // Завершение тренировки: сервер сам считает ккал (пол/замены/пропуски), двигает этап и выбирает фразу
  app.post('/workouts/complete', { preHandler: [requireAuth] }, async (req, reply) => {
    const parsed = completeWorkoutSchema.safeParse(req.body);
    if (!parsed.success) {
      return reply.code(400).send({ error: 'validation_error', details: parsed.error.flatten() });
    }
    const userId = req.authUser!.id;
    const d = parsed.data;

    const outcome = await withTx(async (client) => {
      // Идемпотентность: повторная отправка того же clientUuid не создаёт дубль
      const dup = await client.query(
        'SELECT * FROM workouts WHERE user_id = $1 AND client_uuid = $2',
        [userId, d.clientUuid]
      );
      if (dup.rows.length > 0) {
        return { duplicate: true, workout: dup.rows[0] };
      }

      const profRes = await client.query('SELECT * FROM user_profiles WHERE user_id = $1 FOR UPDATE', [userId]);
      const profile = profRes.rows[0];
      if (!profile) throw new Error('Профиль не найден');

      const gender = (profile.gender === 'female' ? 'female' : 'male') as Gender;
      const goal = profile.goal as GoalId;
      const level = profile.level as Level;
      const stage = Number(profile.stage) || 1;
      const dayIndex = Number(profile.day_index) || 0;
      const lvlCfg = LEVEL_CONFIGS[level] || LEVEL_CONFIGS.experienced;

      const exIds = Array.from(new Set(d.sessionLog.map((x) => x.id)));
      const exRes = await client.query('SELECT * FROM exercises WHERE id = ANY($1::text[])', [exIds]);
      const exMap = new Map<string, any>();
      exRes.rows.forEach((e) => exMap.set(e.id, e));

      let plannedKcal = 0;
      let burnedKcal = 0;
      let totalPlannedSets = 0;
      let totalCompletedSets = 0;
      const skippedNames: string[] = [];
      let completedCount = 0;
      let swappedCount = 0;

      const computedItems = d.sessionLog.map((item) => {
        const ex = exMap.get(item.id);
        const kcalPlanned = ex
          ? estimateExerciseKcal(ex, { level, sets: item.plannedSets, gender, goalId: goal, stage })
          : 0;
        const completedSets = Math.min(item.plannedSets, Math.max(0, item.completedSets));
        const kcalEarned =
          ex && completedSets > 0
            ? estimateExerciseKcal(ex, {
                level,
                sets: completedSets,
                completedSec: ex.is_timed ? item.completedSec ?? null : null,
                gender,
                goalId: goal,
                stage
              })
            : 0;

        plannedKcal += kcalPlanned;
        burnedKcal += kcalEarned;
        totalPlannedSets += item.plannedSets;
        totalCompletedSets += completedSets;

        if (item.replacedFrom) swappedCount += 1;
        if (item.skipped) {
          skippedNames.push(ex?.name || item.id);
        } else if (completedSets > 0) {
          completedCount += 1;
        }

        return {
          exercise_id: item.id,
          exercise_name: ex?.name || item.id,
          replaced_from: item.replacedFrom || null,
          planned_sets: item.plannedSets,
          completed_sets: completedSets,
          completed_sec: item.completedSec || 0,
          skipped: item.skipped,
          kcal_planned: Number(kcalPlanned.toFixed(2)),
          kcal_earned: Number(kcalEarned.toFixed(2))
        };
      });

      const finalPlannedKcal = Math.round(plannedKcal);
      const finalBurnedKcal = Math.round(burnedKcal);
      const plannedDuration = Math.max(
        12,
        Math.round(d.sessionLog.length * lvlCfg.minPerEx * (0.9 + stage * 0.08))
      );
      const durationMin =
        totalCompletedSets === 0
          ? 0
          : Math.max(1, Math.round(plannedDuration * (totalCompletedSets / Math.max(1, totalPlannedSets))));

      // Выбираем неповторяющуюся финальную фразу из БД (100 муж / 100 жен)
      let finishPhrase = `${profile.display_name}, отличная тренировка!`;
      if (totalCompletedSets === 0) {
        finishPhrase = `${profile.display_name}, сегодня получилось заглянуть ненадолго — главное не терять ритм!`;
      } else {
        const recentRes = await client.query<{ phrase_id: number }>(
          'SELECT phrase_id FROM recent_phrases WHERE user_id = $1 ORDER BY shown_at DESC LIMIT 15',
          [userId]
        );
        const excludeIds = recentRes.rows.map((r) => r.phrase_id);
        const phrRes = await client.query<{ id: number; body: string }>(
          `SELECT id, body FROM phrases
           WHERE kind = 'finish' AND gender = $1 AND is_active = TRUE
             AND (cardinality($2::int[]) = 0 OR NOT (id = ANY($2::int[])))
           ORDER BY RANDOM() LIMIT 1`,
          [gender, excludeIds]
        );
        const pickedPhrase = phrRes.rows[0];
        if (pickedPhrase) {
          finishPhrase = pickedPhrase.body.replace(/\{name\}/g, profile.display_name || 'Атлет');
          await client.query(
            'INSERT INTO recent_phrases (user_id, phrase_id) VALUES ($1, $2)',
            [userId, pickedPhrase.id]
          );
        }
      }

      const progRes = await client.query<{ focus: string }>(
        'SELECT focus FROM programs WHERE gender=$1 AND goal=$2 AND stage=$3 AND day_index=$4',
        [gender, goal, stage, dayIndex]
      );
      const focus = progRes.rows[0]?.focus || 'Тренировка дня';
      const title = `День ${dayIndex + 1} · ${focus}`;

      const insertWorkout = await client.query(
        `INSERT INTO workouts (
          user_id, client_uuid, performed_date, performed_hour, title, goal, stage, level,
          duration_min, planned_kcal, burned_kcal, completed_count, total_count,
          skipped_count, swapped_count, skipped_names, finish_phrase
        ) VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13,$14,$15,$16,$17)
        RETURNING *`,
        [
          userId,
          d.clientUuid,
          d.performedDate,
          d.performedHour,
          title,
          goal,
          stage,
          lvlCfg.label,
          durationMin,
          finalPlannedKcal,
          finalBurnedKcal,
          completedCount,
          d.sessionLog.length,
          skippedNames.length,
          swappedCount,
          JSON.stringify(skippedNames),
          finishPhrase
        ]
      );
      const workout = insertWorkout.rows[0];

      for (const it of computedItems) {
        await client.query(
          `INSERT INTO workout_exercises (
            workout_id, exercise_id, exercise_name, replaced_from,
            planned_sets, completed_sets, completed_sec, skipped, kcal_planned, kcal_earned
          ) VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10)`,
          [
            workout.id,
            it.exercise_id,
            it.exercise_name,
            it.replaced_from,
            it.planned_sets,
            it.completed_sets,
            it.completed_sec,
            it.skipped,
            it.kcal_planned,
            it.kcal_earned
          ]
        );
      }

      // Прогресс этапа (без порога: каждая завершённая тренировка = +1/12)
      let nextDayIndex = (dayIndex + 1) % 3;
      let nextStageWorkouts = (Number(profile.stage_workouts) || 0) + 1;
      let nextStage = stage;
      let stageLeveledUp = false;

      if (nextStageWorkouts >= WORKOUTS_PER_STAGE) {
        stageLeveledUp = true;
        nextStage = stage >= 3 ? 1 : stage + 1;
        nextStageWorkouts = 0;
        nextDayIndex = 0;
      }

      await client.query(
        `UPDATE user_profiles
         SET day_index = $2, stage_workouts = $3, stage = $4, updated_at = NOW()
         WHERE user_id = $1`,
        [userId, nextDayIndex, nextStageWorkouts, nextStage]
      );

      // Пересчитываем достижения
      const [histRes, defsRes] = await Promise.all([
        client.query(
          'SELECT performed_date, performed_hour, burned_kcal, stage FROM workouts WHERE user_id = $1',
          [userId]
        ),
        client.query('SELECT * FROM achievement_defs ORDER BY sort_order ASC')
      ]);
      const achievements = computeAchievements(histRes.rows, defsRes.rows);

      for (const ach of achievements) {
        await client.query(
          `INSERT INTO user_achievements (user_id, achievement_id, current_tier, progress_value, unlocked_at, updated_at)
           VALUES ($1,$2,$3,$4, CASE WHEN $3 > 0 THEN NOW() ELSE NULL END, NOW())
           ON CONFLICT (user_id, achievement_id) DO UPDATE SET
             current_tier = EXCLUDED.current_tier,
             progress_value = EXCLUDED.progress_value,
             unlocked_at = COALESCE(user_achievements.unlocked_at, EXCLUDED.unlocked_at),
             updated_at = NOW()`,
          [userId, ach.id, ach.tier, ach.value]
        );
      }

      return {
        duplicate: false,
        workout,
        completeSummary: {
          stage,
          dayNumber: dayIndex + 1,
          kcal: finalBurnedKcal,
          plannedKcal: finalPlannedKcal,
          durationMin,
          completedCount,
          totalCount: d.sessionLog.length,
          skippedCount: skippedNames.length,
          skippedNames,
          finishPhrase,
          stageWorkoutsDone: stageLeveledUp ? WORKOUTS_PER_STAGE : nextStageWorkouts,
          stageLeveledUp,
          nextStage
        },
        achievements
      };
    });

    return reply.code(outcome.duplicate ? 200 : 201).send(outcome);
  });

  // Одноразовый безопасный перенос истории из localStorage (tvoy_ritm_state_v4) с сохранением hour
  app.post('/workouts/migrate', { preHandler: [requireAuth] }, async (req, reply) => {
    const parsed = migrateSchema.safeParse(req.body);
    if (!parsed.success) {
      return reply.code(400).send({ error: 'validation_error', details: parsed.error.flatten() });
    }
    const userId = req.authUser!.id;
    let importedWorkouts = 0;
    let importedMeasures = 0;

    await withTx(async (client) => {
      for (const w of parsed.data.workouts) {
        const res = await client.query(
          `INSERT INTO workouts (
            user_id, client_uuid, performed_date, performed_hour, title, goal, stage, level,
            duration_min, planned_kcal, burned_kcal, skipped_count, skipped_names
          ) VALUES ($1,$2,$3,$4,$5,'toning',$6,$7,$8,$9,$10,$11,$12)
          ON CONFLICT (user_id, client_uuid) DO NOTHING`,
          [
            userId,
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

      for (const m of parsed.data.measurements) {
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
          [userId, m.date, m.weight ?? null, m.waist ?? null, m.chest ?? null, m.hips ?? null]
        );
        if (res.rowCount && res.rowCount > 0) importedMeasures += 1;
      }
    });

    return reply.send({ importedWorkouts, importedMeasures });
  });

  app.get('/analytics', { preHandler: [requireAuth] }, async (req, reply) => {
    const userId = req.authUser!.id;
    const [workoutsRes, measuresRes, achDefsRes] = await Promise.all([
      pool.query(
        'SELECT * FROM workouts WHERE user_id = $1 ORDER BY performed_date DESC, created_at DESC',
        [userId]
      ),
      pool.query(
        'SELECT * FROM measurements WHERE user_id = $1 ORDER BY measured_date ASC',
        [userId]
      ),
      pool.query('SELECT * FROM achievement_defs ORDER BY sort_order ASC')
    ]);

    const achievements = computeAchievements(workoutsRes.rows, achDefsRes.rows);
    const totalKcal = workoutsRes.rows.reduce((s, w) => s + (Number(w.burned_kcal) || 0), 0);

    return reply.send({
      totalWorkouts: workoutsRes.rows.length,
      totalKcal,
      workouts: workoutsRes.rows,
      measurements: measuresRes.rows,
      achievements
    });
  });

  app.get('/workouts/:id', { preHandler: [requireAuth] }, async (req, reply) => {
    const userId = req.authUser!.id;
    const rawId = (req.params as { id: string }).id;
    const idCheck = z.string().uuid().safeParse(rawId);
    if (!idCheck.success) {
      return reply.code(400).send({ error: 'invalid_id', message: 'Некорректный идентификатор' });
    }
    const workoutId = idCheck.data;
    const wRes = await pool.query(
      'SELECT * FROM workouts WHERE id = $1 AND user_id = $2',
      [workoutId, userId]
    );
    if (wRes.rows.length === 0) {
      return reply.code(404).send({ error: 'not_found' });
    }
    const itemsRes = await pool.query(
      'SELECT * FROM workout_exercises WHERE workout_id = $1 ORDER BY id ASC',
      [workoutId]
    );
    return reply.send({ workout: wRes.rows[0], exercises: itemsRes.rows });
  });

  app.post('/measurements', { preHandler: [requireAuth] }, async (req, reply) => {
    const parsed = measurementSchema.safeParse(req.body);
    if (!parsed.success) {
      return reply.code(400).send({ error: 'validation_error', details: parsed.error.flatten() });
    }
    const d = parsed.data;
    const { rows } = await pool.query(
      `INSERT INTO measurements (user_id, measured_date, weight_kg, waist_cm, chest_cm, hips_cm)
       VALUES ($1,$2,$3,$4,$5,$6)
       RETURNING *`,
      [req.authUser!.id, d.measuredDate, d.weightKg ?? null, d.waistCm ?? null, d.chestCm ?? null, d.hipsCm ?? null]
    );
    return reply.code(201).send({ measurement: rows[0] });
  });

  app.delete('/measurements/:id', { preHandler: [requireAuth] }, async (req, reply) => {
    const rawId = (req.params as { id: string }).id;
    const idCheck = z.string().uuid().safeParse(rawId);
    if (!idCheck.success) {
      return reply.code(400).send({ error: 'invalid_id', message: 'Некорректный идентификатор' });
    }
    const id = idCheck.data;
    const res = await pool.query(
      'DELETE FROM measurements WHERE id = $1 AND user_id = $2',
      [id, req.authUser!.id]
    );
    if (!res.rowCount) {
      return reply.code(404).send({ error: 'not_found' });
    }
    return reply.send({ deleted: true });
  });
}
