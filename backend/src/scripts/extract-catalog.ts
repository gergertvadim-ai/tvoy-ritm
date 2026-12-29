import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export interface ExtractedCatalog {
  exercises: Array<{
    id: string;
    name: string;
    gear: string[];
    fallback_id: string | null;
    gender_focus: string;
    muscles: string[];
    youtube_search_url: string | null;
    tips: string | null;
    is_timed: boolean;
    work_sec_by_level: Record<string, number> | null;
    kcal_per_set: number | null;
    kcal_per_min: number | null;
    alternatives: string[];
    contra_tags: string[];
    phases_svg: Array<{ caption: string; svg: string }>;
  }>;
  warmupSteps: Array<{
    id: string;
    sort_order: number;
    name: string;
    duration_sec: number;
    muscles: string[];
    tips: string | null;
    youtube_search_url: string | null;
    phases_svg: Array<{ caption: string; svg: string }>;
  }>;
  programs: Array<{
    gender: 'male' | 'female';
    goal: 'comeback' | 'weight_loss' | 'toning' | 'strength';
    stage: number;
    day_index: number;
    focus: string;
    exercise_ids: string[];
    fallback_pool: string[];
  }>;
  phrases: {
    start: string[];
    finishMale: string[];
    finishFemale: string[];
  };
}

/**
 * Автоматически извлекает актуальные 99 упражнений, 66 SVG-схем замен,
 * 72 программы, разминку и 200+ фраз прямо из рабочей папки www/js/.
 */
export function extractCatalogFromWww(repoRoot?: string): ExtractedCatalog {
  const root = repoRoot || path.resolve(__dirname, '../../..');
  const exPath = path.join(root, 'www', 'js', 'exercises-svg.js');
  const appPath = path.join(root, 'www', 'js', 'app.js');

  const exCode = fs.readFileSync(exPath, 'utf8');
  const appCode = fs.readFileSync(appPath, 'utf8');

  // Загружаем каталог в изолированном VM-контексте
  const sandbox: { window: Record<string, unknown> } = { window: {} };
  vm.runInNewContext(exCode, sandbox);
  const cat = sandbox.window.RitmCatalog as {
    EXERCISES: Record<string, any>;
    WARMUP_STEPS: Array<any>;
    GOALS: Record<string, any>;
    buildWorkoutForGoal: (args: Record<string, unknown>) => {
      dayFocus: string;
      exercises: Array<{ id: string }>;
    };
  };

  if (!cat || !cat.EXERCISES) {
    throw new Error('Не удалось загрузить window.RitmCatalog из www/js/exercises-svg.js');
  }

  const exercises = Object.values(cat.EXERCISES).map((ex: any) => ({
    id: String(ex.id),
    name: String(ex.name),
    gear: Array.isArray(ex.gear) ? ex.gear : ['bodyweight'],
    fallback_id: ex.fallback ? String(ex.fallback) : null,
    gender_focus: String(ex.genderFocus || 'all'),
    muscles: Array.isArray(ex.muscles) ? ex.muscles : [],
    youtube_search_url: ex.youtubeUrl ? String(ex.youtubeUrl) : null,
    tips: ex.tips ? String(ex.tips) : null,
    is_timed: Boolean(ex.isTimed),
    work_sec_by_level: ex.workSecByLevel ? { ...ex.workSecByLevel } : null,
    kcal_per_set: ex.kcalPerSet !== undefined ? Number(ex.kcalPerSet) : null,
    kcal_per_min: ex.kcalPerMin !== undefined ? Number(ex.kcalPerMin) : null,
    alternatives: Array.isArray(ex.alternatives) ? ex.alternatives : [],
    contra_tags: Array.isArray(ex.contraTags) ? ex.contraTags : [],
    phases_svg: Array.isArray(ex.phases) ? ex.phases : []
  }));

  const warmupSteps = (cat.WARMUP_STEPS || []).map((w: any, idx: number) => ({
    id: String(w.id),
    sort_order: idx + 1,
    name: String(w.name),
    duration_sec: Number(w.durationSec) || 45,
    muscles: Array.isArray(w.muscles) ? w.muscles : [],
    tips: w.tips ? String(w.tips) : null,
    youtube_search_url: w.youtubeUrl ? String(w.youtubeUrl) : null,
    phases_svg: Array.isArray(w.phases) ? w.phases : []
  }));

  // Собираем все 72 программы (2 пола × 4 цели × 3 этапа × 3 дня) с полным набором инвентаря
  const fullInventory = [
    'dumbbells_3_10',
    'barbell',
    'jump_rope',
    'band',
    'ankle_weights_1',
    'pullup_bar',
    'kettlebell',
    'bench_chair',
    'long_band',
    'ab_wheel',
    'fitball',
    'bodyweight'
  ];
  const genders: Array<'male' | 'female'> = ['male', 'female'];
  const goals: Array<'comeback' | 'weight_loss' | 'toning' | 'strength'> = [
    'comeback',
    'weight_loss',
    'toning',
    'strength'
  ];
  const programs: ExtractedCatalog['programs'] = [];

  for (const gender of genders) {
    const fallbackPool =
      gender === 'male'
        ? [
            'pushups',
            'diamond_pushups',
            'pike_pushups',
            'towel_isometric_curl',
            'chair_tricep_dips',
            'neck_isometric_holds',
            'neck_flexion_extension_lying',
            'superman_back',
            'bodyweight_squat',
            'plank_ankle_taps'
          ]
        : [
            'glute_bridge',
            'sumo_squat_glutes',
            'reverse_lunges_bw',
            'superman_back',
            'chair_tricep_dips',
            'pushups',
            'plank_ankle_taps',
            'bicycle_crunches',
            'jumping_jacks'
          ];

    for (const goal of goals) {
      for (const stage of [1, 2, 3]) {
        for (const dayIndex of [0, 1, 2]) {
          const built = cat.buildWorkoutForGoal({
            goalId: goal,
            stage,
            level: 'experienced',
            dayIndex,
            inventory: fullInventory,
            gender
          });
          programs.push({
            gender,
            goal,
            stage,
            day_index: dayIndex,
            focus: built.dayFocus,
            exercise_ids: built.exercises.map((e) => e.id),
            fallback_pool: fallbackPool
          });
        }
      }
    }
  }

  // Извлекаем массивы фраз из app.js
  const extractStringArray = (varName: string): string[] => {
    const rx = new RegExp(`const\\s+${varName}\\s*=\\s*\\[([\\s\\S]*?)\\];`);
    const match = appCode.match(rx);
    if (!match) return [];
    const arr = vm.runInNewContext(`[${match[1]}]`);
    return Array.isArray(arr) ? arr.map(String) : [];
  };

  return {
    exercises,
    warmupSteps,
    programs,
    phrases: {
      start: extractStringArray('START_PHRASES'),
      finishMale: extractStringArray('FINISH_PHRASES_MALE'),
      finishFemale: extractStringArray('FINISH_PHRASES_FEMALE')
    }
  };
}
