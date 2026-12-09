window.RITM_PROFILE = {
  id: 'irina',
  appId: 'ru.tvoyritm.irina',
  appName: 'ТВОЙ РИТМ · Ирина',
  userName: 'Ирина',
  gender: 'female',
  theme: 'female',
  welcomeSlogan: 'Ирина, это Твой ритм',
  welcomeSubtitle: 'Бережная энергия, тонус и уверенность в каждом движении.',
  defaultLevel: 'beginner',
  defaultGoal: 'toning',

  inventory: ['dumbbells_3_10', 'barbell', 'jump_rope', 'band', 'ankle_weights_1'],

  guiltyPleasure: {
    name: 'ромовая баба из Мастерской муки',
    titleLabel: 'Эквивалент в ромовых бабах',
    unitNominative: 'ромовая баба из Мастерской муки',
    unitGenitive: 'ромовой бабы из Мастерской муки',
    unitPlural: 'ромовых баб из Мастерской муки',
    kcalPerUnit: 650,
    emoji: '🧁',
    jokes: {
      zero: 'Первая тренировка откроет сладкий счёт сожжённым калориям!',
      started: 'Счёт открыт — двигаемся к целой ромовой бабе без угрызений совести!',
      medium: 'Уже больше двух ромовых баб отработано на тренировках. Отличный темп!',
      high: 'Целый кондитерский запас уже переплавлен в лёгкость и тонус!'
    }
  },

  cloud: {
    supabaseUrl: 'https://vocynzrxffujhuwuwaoz.supabase.co',
    supabasePublishableKey: 'sb_publishable_dYdq1rGdxc54dBFoSY5PIg_E2HXe1J1',
    syncToken: 'RTM-IRN-5174-K9P4'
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
      'Ровный, красивый ритм, Ирина. Скоро продолжим «{currentExercise}».'
    ],
    beforeNextExercise: [
      '«{prevExercise}» выполнено, Ирина! Следующий шаг — «{nextExercise}».',
      'Отличная работа, Ирина. Переводим дух и смотрим технику «{nextExercise}».',
      'Супер, Ирина! Двигаемся дальше — впереди «{nextExercise}».'
    ]
  }
};