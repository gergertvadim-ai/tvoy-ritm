window.RITM_PROFILE = {
  id: 'vadim',
  appId: 'ru.tvoyritm.vadim',
  appName: 'ТВОЙ РИТМ · Вадим',
  userName: 'Вадим',
  gender: 'male',
  theme: 'male',
  welcomeSlogan: 'Вадим, это Твой ритм',
  welcomeSubtitle: 'Чёткий темп, понятная нагрузка и прогресс без лишнего шума.',
  defaultLevel: 'experienced', // 'beginner' | 'experienced' | 'expert'
  defaultGoal: 'toning_strength', // 'toning_strength' | 'strength_base' | 'fat_burn'

  inventory: ['dumbbells_3_10', 'barbell', 'jump_rope', 'band', 'ankle_weights_1'],

  guiltyPleasure: {
    name: 'торт «Наполеон»',
    unitNominative: 'кусок «Наполеона»',
    unitGenitive: 'куска «Наполеона»',
    unitPlural: 'кусков «Наполеона»',
    kcalPerUnit: 430,
    emoji: '🍰'
  },

  cloud: {
    supabaseUrl: 'https://vocynzrxffujhuwuwaoz.supabase.co',
    supabasePublishableKey: 'sb_publishable_dYdq1rGdxc54dBFoSY5PIg_E2HXe1J1',
    syncToken: 'RTM-VDM-8492-X7A1'
  },

  restPhrases: {
    beforeFirstSet: [
      'Вадим, посмотри схему ниже — проверь траекторию и включайся в работу.',
      'Разбери технику перед стартом, Вадим. Первый подход задаёт ритм всему упражнению.',
      'Сфокусируйся на амплитуде, Вадим. Спокойный вдох — и поехали.'
    ],
    betweenSets: [
      'Отличный темп, Вадим. Восстанови дыхание — впереди ещё {remaining} {setsWord}.',
      'Держи ритм, Вадим. Не торопи паузу, пусть мышцы наберут ресурс под следующий подход.',
      'Чёткая работа, Вадим. Стряхни напряжение, скоро продолжим «{currentExercise}».'
    ],
    beforeNextExercise: [
      'Упражнение «{prevExercise}» закрыто, Вадим! Дальше по плану — «{nextExercise}».',
      'Хороший задел, Вадим. Переключаемся: изучи схему для «{nextExercise}».',
      'Отличная связка, Вадим. Восстанови пульс и готовься к «{nextExercise}».'
    ]
  }
};
