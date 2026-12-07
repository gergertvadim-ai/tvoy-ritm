window.RITM_PROFILE = {
  id: 'irina',
  appId: 'ru.tvoyritm.irina',
  appName: 'ТВОЙ РИТМ · Ирина',
  userName: 'Ирина',
  gender: 'female',
  welcomeSlogan: 'Ирина, это Твой ритм',
  welcomeSubtitle: 'Бережная энергия, тонус и уверенность в каждом движении.',
  defaultLevel: 'beginner', // 'beginner' | 'experienced' | 'expert'

  inventory: ['dumbbells_3_10', 'barbell', 'jump_rope', 'band', 'ankle_weights_1'],

  guiltyPleasure: {
    name: 'торт «Наполеон»',
    unitNominative: 'кусок «Наполеона»',
    unitGenitive: 'куска «Наполеона»',
    unitPlural: 'кусков «Наполеона»',
    kcalPerUnit: 300,
    emoji: '🍰'
  },

  cloud: {
    supabaseUrl: 'https://vocynzrxffujhuwuwaoz.supabase.co/rest/v1/',      // Тот же Project URL из Supabase
    supabaseAnonKey: 'sb_publishable_dYdq1rGdxc54dBFoSY5PIg_E2HXe1J1',  // Тот же anon public key
    syncToken: 'RTM-IRN-5174-K9P3'
  },

  restPhrases: {
    beforeFirstSet: [
      'Ирина, взгляни на схему перед стартом — поймай комфортную амплитуду.',
      'Настройся на свой темп, Ирина. Главное — плавность и контроль.',
      'Посмотри технику и целевые мышцы, Ирина. Начинаем уверенно и без спешки.'
    ],
    betweenSets: [
      'Прекрасно идёшь, Ирина! Сделай глубокий вдох — осталось {remaining} {setsWord}.',
      'Ты молодец, Ирина. Дай телу секунду восстановиться перед следующим подходом.',
      'Ровный, красивый ритм, Ирина. Скоро продолжаем «{currentExercise}».'
    ],
    beforeNextExercise: [
      '«{prevExercise}» выполнено, Ирина! Следующий шаг — «{nextExercise}».',
      'Отличная работа, Ирина. Переводим дух и смотрим технику «{nextExercise}».',
      'Супер, Ирина! Двигаемся дальше — впереди «{nextExercise}».'
    ]
  }
};
