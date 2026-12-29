export interface WorkoutRecordForAch {
  performed_date: string;
  performed_hour: number;
  burned_kcal: number;
  stage: number;
}

export interface AchievementDef {
  id: string;
  title: string;
  description: string;
  metric_key: string;
  thresholds: number[];
  unit: string;
  icon_key: string;
}

export interface ComputedAchievement {
  id: string;
  title: string;
  description: string;
  iconKey: string;
  unit: string;
  tier: number;
  maxTier: number;
  value: number;
  nextTarget: number | null;
  progressPct: number;
  unlocked: boolean;
}

export const DEFAULT_ACHIEVEMENT_DEFS: AchievementDef[] = [
  { id: 'first_step', title: 'Первый шаг', description: 'Первые завершённые тренировки', metric_key: 'total_workouts', thresholds: [1, 5, 15, 30, 50], unit: 'тр.', icon_key: 'first_step' },
  { id: 'fire_kcal', title: 'Печь калорий', description: 'Суммарно сожжённые калории', metric_key: 'total_kcal', thresholds: [500, 2000, 5000, 10000, 25000], unit: 'ккал', icon_key: 'fire_kcal' },
  { id: 'early_bird', title: 'Ранняя пташка', description: 'Тренировки до 10:00 утра', metric_key: 'early_workouts', thresholds: [1, 5, 10, 20, 35], unit: 'утро', icon_key: 'early_bird' },
  { id: 'night_owl', title: 'Вечерний ритм', description: 'Тренировки после 19:00', metric_key: 'evening_workouts', thresholds: [1, 5, 10, 20, 35], unit: 'веч.', icon_key: 'night_owl' },
  { id: 'streak_days', title: 'Железный ритм', description: 'Регулярность по дням подряд', metric_key: 'best_streak', thresholds: [2, 4, 7, 14, 30], unit: 'дн.', icon_key: 'streak_days' },
  { id: 'stage_master', title: 'Мастер этапов', description: 'Пройденные этапы программы', metric_key: 'max_stage', thresholds: [1, 2, 3], unit: 'этап', icon_key: 'stage_master' }
];

function calcBestStreak(dates: string[]): number {
  const unique = Array.from(new Set(dates)).sort();
  if (unique.length === 0) return 0;
  let best = 1;
  let cur = 1;
  for (let i = 1; i < unique.length; i++) {
    const prev = Date.parse(`${unique[i - 1]}T00:00:00Z`);
    const next = Date.parse(`${unique[i]}T00:00:00Z`);
    const diffDays = Math.round((next - prev) / 86_400_000);
    if (diffDays === 1) {
      cur += 1;
      if (cur > best) best = cur;
    } else if (diffDays > 1) {
      cur = 1;
    }
  }
  return best;
}

export function computeAchievements(
  history: WorkoutRecordForAch[],
  defs: AchievementDef[] = DEFAULT_ACHIEVEMENT_DEFS
): ComputedAchievement[] {
  const metrics: Record<string, number> = {
    total_workouts: history.length,
    total_kcal: history.reduce((sum, w) => sum + (Number(w.burned_kcal) || 0), 0),
    early_workouts: history.filter((w) => Number(w.performed_hour) < 10).length,
    evening_workouts: history.filter((w) => Number(w.performed_hour) >= 19).length,
    best_streak: calcBestStreak(history.map((w) => String(w.performed_date).slice(0, 10))),
    max_stage: history.reduce((m, w) => Math.max(m, Number(w.stage) || 1), 0)
  };

  return defs.map((d) => {
    const value = metrics[d.metric_key] ?? 0;
    const thresholds = Array.isArray(d.thresholds) && d.thresholds.length > 0 ? d.thresholds : [1];
    let tier = 0;
    for (const t of thresholds) {
      if (value >= t) tier += 1;
    }
    const maxTier = thresholds.length;
    const nextTarget = tier < maxTier ? thresholds[tier] : null;
    const prevTarget = tier > 0 ? thresholds[tier - 1] : 0;
    const progressPct =
      nextTarget === null
        ? 100
        : Math.max(0, Math.min(100, Math.round(((value - prevTarget) / Math.max(1, nextTarget - prevTarget)) * 100)));

    return {
      id: d.id,
      title: d.title,
      description: d.description,
      iconKey: d.icon_key,
      unit: d.unit,
      tier,
      maxTier,
      value,
      nextTarget,
      progressPct,
      unlocked: tier >= 1
    };
  });
}
