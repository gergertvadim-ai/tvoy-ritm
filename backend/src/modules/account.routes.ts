import type { FastifyInstance } from 'fastify';
import { z } from 'zod';
import { pool } from '../db/pool.js';
import { requireAuth } from '../lib/auth.js';

const guiltySchema = z.object({
  name: z.string().min(1).max(60),
  emoji: z.string().min(1).max(8),
  kcalPerUnit: z.number().positive().max(5000),
  unitGenitive: z.string().min(1).max(40)
});

const settingsSchema = z.object({
  restSec: z.number().int().min(15).max(300).optional(),
  wakeLock: z.boolean().optional(),
  soundEnabled: z.boolean().optional(),
  soundTheme: z
    .enum(['kinetic_chord', 'arena_gong', 'double_pulse', 'cyber_rise', 'classic_beep'])
    .optional()
});

const onboardingSchema = z.object({
  displayName: z.string().min(1).max(60),
  gender: z.enum(['male', 'female']),
  level: z.enum(['beginner', 'experienced', 'expert']),
  goal: z.enum(['comeback', 'weight_loss', 'toning', 'strength']),
  inventory: z.array(z.string().max(40)).min(1).max(16),
  contraindications: z.array(z.string().max(40)).max(12).optional(),
  excludedModes: z.array(z.string().max(40)).max(12).optional(),
  guiltyPleasure: guiltySchema.optional()
});

const profilePatchSchema = z.object({
  displayName: z.string().min(1).max(60).optional(),
  gender: z.enum(['male', 'female']).optional(),
  level: z.enum(['beginner', 'experienced', 'expert']).optional(),
  goal: z.enum(['comeback', 'weight_loss', 'toning', 'strength']).optional(),
  stage: z.number().int().min(1).max(3).optional(),
  stageWorkouts: z.number().int().min(0).max(12).optional(),
  dayIndex: z.number().int().min(0).max(2).optional(),
  inventory: z.array(z.string().max(40)).min(1).max(16).optional(),
  contraindications: z.array(z.string().max(40)).max(12).optional(),
  excludedModes: z.array(z.string().max(40)).max(12).optional(),
  guiltyPleasure: guiltySchema.optional(),
  settings: settingsSchema.optional()
});

export async function registerAccountRoutes(app: FastifyInstance): Promise<void> {
  // Сохранение ответов онбординга (имя, пол/тема, уровень, цель, инвентарь, вкусняшка)
  app.post('/account/onboarding', { preHandler: [requireAuth] }, async (req, reply) => {
    const parsed = onboardingSchema.safeParse(req.body);
    if (!parsed.success) {
      return reply.code(400).send({ error: 'validation_error', details: parsed.error.flatten() });
    }
    const userId = req.authUser!.id;
    const d = parsed.data;

    const { rows } = await pool.query(
      `UPDATE user_profiles
       SET display_name = $2,
           gender = $3,
           level = $4,
           goal = $5,
           inventory = $6::jsonb,
           contraindications = $7::jsonb,
           guilty_pleasure = COALESCE($8::jsonb, guilty_pleasure),
           onboarding_done = TRUE,
           updated_at = NOW()
       WHERE user_id = $1
       RETURNING *`,
      [
        userId,
        d.displayName.trim(),
        d.gender,
        d.level,
        d.goal,
        JSON.stringify(d.inventory),
        JSON.stringify(d.excludedModes || d.contraindications || []),
        d.guiltyPleasure ? JSON.stringify(d.guiltyPleasure) : null
      ]
    );

    return reply.send({ profile: rows[0] });
  });

  // Обновление профиля и настроек
  app.patch('/account/profile', { preHandler: [requireAuth] }, async (req, reply) => {
    const parsed = profilePatchSchema.safeParse(req.body);
    if (!parsed.success) {
      return reply.code(400).send({ error: 'validation_error', details: parsed.error.flatten() });
    }
    const userId = req.authUser!.id;
    const d = parsed.data;

    const { rows } = await pool.query(
      `UPDATE user_profiles
       SET display_name = COALESCE($2, display_name),
           gender = COALESCE($3, gender),
           level = COALESCE($4, level),
           goal = COALESCE($5, goal),
           stage = COALESCE($6, stage),
           stage_workouts = COALESCE($7, stage_workouts),
           day_index = COALESCE($8, day_index),
           inventory = COALESCE($9::jsonb, inventory),
           contraindications = COALESCE($10::jsonb, contraindications),
           guilty_pleasure = COALESCE($11::jsonb, guilty_pleasure),
           settings = CASE
             WHEN $12::jsonb IS NULL THEN settings
             ELSE settings || $12::jsonb
           END,
           updated_at = NOW()
       WHERE user_id = $1
       RETURNING *`,
      [
        userId,
        d.displayName ? d.displayName.trim() : null,
        d.gender ?? null,
        d.level ?? null,
        d.goal ?? null,
        d.stage ?? null,
        d.stageWorkouts ?? null,
        d.dayIndex ?? null,
        d.inventory ? JSON.stringify(d.inventory) : null,
        (d.excludedModes || d.contraindications) ? JSON.stringify(d.excludedModes || d.contraindications) : null,
        d.guiltyPleasure ? JSON.stringify(d.guiltyPleasure) : null,
        d.settings ? JSON.stringify(d.settings) : null
      ]
    );

    return reply.send({ profile: rows[0] });
  });

  // Полный экспорт данных пользователя (152-ФЗ)
  app.get('/account/export', { preHandler: [requireAuth] }, async (req, reply) => {
    const userId = req.authUser!.id;
    const [userRes, profileRes, workoutsRes, measuresRes, subRes] = await Promise.all([
      pool.query(
        `SELECT email, role, privacy_accepted_at, terms_accepted_at,
                medical_disclaimer_accepted_at, legal_doc_version, created_at
         FROM users WHERE id = $1`,
        [userId]
      ),
      pool.query('SELECT * FROM user_profiles WHERE user_id = $1', [userId]),
      pool.query('SELECT * FROM workouts WHERE user_id = $1 ORDER BY performed_date DESC', [userId]),
      pool.query('SELECT * FROM measurements WHERE user_id = $1 ORDER BY measured_date DESC', [userId]),
      pool.query('SELECT plan_id, status, provider, started_at, expires_at FROM subscriptions WHERE user_id = $1', [userId])
    ]);

    return reply.send({
      exportedAt: new Date().toISOString(),
      account: userRes.rows[0] || null,
      profile: profileRes.rows[0] || null,
      subscription: subRes.rows[0] || null,
      workouts: workoutsRes.rows,
      measurements: measuresRes.rows
    });
  });

  // Обязательное требование RuStore и 152-ФЗ: полное каскадное удаление аккаунта и всех данных
  app.delete('/account', { preHandler: [requireAuth] }, async (req, reply) => {
    const userId = req.authUser!.id;
    await pool.query('DELETE FROM users WHERE id = $1', [userId]);
    return reply.send({ deleted: true });
  });
}
