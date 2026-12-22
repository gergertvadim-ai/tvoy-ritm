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
  defaultGoal: 'toning', // 'comeback' | 'weight_loss' | 'toning' | 'strength'

  inventory: ['dumbbells_3_10', 'barbell', 'jump_rope', 'band', 'ankle_weights_1'],

  guiltyPleasure: {
    name: 'чизбургер из Бургер Кинга',
    titleLabel: 'Эквивалент в чизбургерах',
    unitNominative: 'чизбургер из Бургер Кинга',
    unitGenitive: 'чизбургера из Бургер Кинга',
    unitPlural: 'чизбургеров из Бургер Кинга',
    kcalPerUnit: 286,
    emoji: '🍔',
    jokes: {
      zero: 'Первая тренировка откроет счёт отработанным бургерам!',
      started: 'Счёт открыт — первый чизбургер уже в процессе отработки!',
      medium: 'Больше двух чизбургеров переведено в чистую энергию. Мощный темп!',
      high: 'Солидный бургер-сет уже сгорел в твоём рабочем ритме!'
    }
  },

  cloud: {
    supabaseUrl: 'https://vocynzrxffujhuwuwaoz.supabase.co',
    supabasePublishableKey: 'sb_publishable_dYdq1rGdxc54dBFoSY5PIg_E2HXe1J1',
    syncToken: 'RTM-VDM-8492-X7A2'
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