export type Gender = 'male' | 'female';
export type Level = 'beginner' | 'experienced' | 'expert';
export type GoalId = 'comeback' | 'weight_loss' | 'toning' | 'strength';

export const GOAL_KCAL_MULT: Record<GoalId, number> = {
  comeback: 0.9,
  weight_loss: 1.2,
  toning: 1.0,
  strength: 1.1
};

export const LEVEL_CONFIGS: Record<
  Level,
  { sets: number; reps: string; restMultiplier: number; minPerEx: number; label: string }
> = {
  beginner: { sets: 3, reps: '10–12 повторений', restMultiplier: 1.15, minPerEx: 4.5, label: 'Новичок' },
  experienced: { sets: 4, reps: '12–15 повторений', restMultiplier: 1.0, minPerEx: 5.5, label: 'Опытный' },
  expert: { sets: 4, reps: '15–20 повторений', restMultiplier: 0.85, minPerEx: 6.5, label: 'Эксперт' }
};

export const GOAL_SETS_DELTA: Record<GoalId, number> = {
  comeback: -1,
  weight_loss: 0,
  toning: 0,
  strength: 1
};

export interface ExerciseKcalShape {
  is_timed: boolean;
  work_sec_by_level?: Record<string, number> | null;
  kcal_per_set?: number | string | null;
  kcal_per_min?: number | string | null;
}

export function getExerciseWorkSec(ex: ExerciseKcalShape, level: Level): number {
  if (!ex.is_timed) return 0;
  const byLvl = ex.work_sec_by_level || {};
  if (byLvl[level]) return Number(byLvl[level]);
  if (level === 'beginner') return 30;
  if (level === 'expert') return 60;
  return 45;
}

/**
 * Единая серверная формула расчёта калорий на упражнение.
 * Мужчины: × 1.0, Женщины: × 0.72.
 * Пропущенные подходы (sets = 0 / completedSec = 0) дают ровно 0 ккал.
 */
export function estimateExerciseKcal(
  ex: ExerciseKcalShape,
  opts: {
    level: Level;
    sets: number;
    completedSec?: number | null;
    gender: Gender;
    goalId: GoalId;
    stage: number;
  }
): number {
  const genderMult = opts.gender === 'female' ? 0.72 : 1.0;
  const levelVolMult = opts.level === 'beginner' ? 0.88 : opts.level === 'expert' ? 1.18 : 1.0;
  const goalKcalMult = GOAL_KCAL_MULT[opts.goalId] ?? 1.0;
  const goalPaceMult = 0.92 + (goalKcalMult - 0.9) * 0.45;
  const stageNum = [1, 2, 3].includes(opts.stage) ? opts.stage : 1;
  const stageMult = 0.95 + (stageNum - 1) * 0.05;

  if (ex.is_timed) {
    const ratePerMin = Number(ex.kcal_per_min) || 8.0;
    const totalSec =
      opts.completedSec !== undefined && opts.completedSec !== null
        ? Math.max(0, Number(opts.completedSec) || 0)
        : Math.max(0, opts.sets) * getExerciseWorkSec(ex, opts.level);
    if (totalSec <= 0) return 0;
    return (totalSec / 60) * ratePerMin * genderMult * stageMult;
  }

  const sets = Math.max(0, Number(opts.sets) || 0);
  if (sets <= 0) return 0;
  const basePerSet = Number(ex.kcal_per_set) || 7.5;
  return sets * basePerSet * levelVolMult * goalPaceMult * stageMult * genderMult;
}

export function calcSetsPerExercise(level: Level, goalId: GoalId, stage: number): number {
  const cfg = LEVEL_CONFIGS[level] || LEVEL_CONFIGS.experienced;
  const delta = GOAL_SETS_DELTA[goalId] ?? 0;
  return Math.max(2, cfg.sets + delta + (stage >= 3 ? 1 : 0));
}
