window.RITM_PROFILE = {
  id: 'vadim',
  appId: 'ru.tvoyritm.vadim',
  appName: 'ТВОЙ РИТМ · Вадим',
  userName: 'Вадим',
  gender: 'male',
  welcomeSlogan: 'Вадим, это Твой ритм',
  welcomeSubtitle: 'Чёткий темп, понятная нагрузка и прогресс без лишнего шума.',
  defaultLevel: 'experienced', // 'beginner' | 'experienced' | 'expert'

  // Инвентарь, под который собрана программа
  inventory: ['dumbbells_3_10', 'barbell', 'jump_rope', 'band', 'ankle_weights_1'],

  // Персональный эквивалент калорий для аналитики
  guiltyPleasure: {
    name: 'торт «Наполеон»',
    unitNominative: 'кусок «Наполеона»',
    unitGenitive: 'куска «Наполеона»',
    unitPlural: 'кусков «Наполеона»',
    kcalPerUnit: 300,
    emoji: '🍰'
  },

  // Облачный сейф (вставь свои данные из Supabase или оставь пустым для локального режима)
  cloud: {
    supabaseUrl: 'https://vocynzrxffujhuwuwaoz.supabase.co/rest/v1/',      // Например: 'https://xyzcompany.supabase.co'
    supabaseAnonKey: 'sb_publishable_dYdq1rGdxc54dBFoSY5PIg_E2HXe1J1',  // Вставь anon public key
    syncToken: 'RTM-VDM-8492-X7A1'
  },

  // Логичные фразы на перерывах (подставляются по контексту этапа отдыха)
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
