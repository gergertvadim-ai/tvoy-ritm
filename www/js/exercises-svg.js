(function () {
  const GEAR_LABELS = {
    dumbbells_3_10: 'Гантели (3–10 кг)',
    barbell: 'Штанга / гриф',
    jump_rope: 'Скакалка',
    band: 'Фитнес-резинка',
    ankle_weights_1: 'Утяжелители 1 кг',
    bodyweight: 'Свой вес'
  };

  const LEVEL_CONFIGS = {
    beginner: {
      id: 'beginner',
      label: 'Новичок',
      sets: 3,
      reps: '10–12 повторений',
      restMultiplier: 1.15,
      kcalPerEx: 42,
      minPerEx: 4.5
    },
    experienced: {
      id: 'experienced',
      label: 'Опытный',
      sets: 4,
      reps: '12–15 повторений',
      restMultiplier: 1.0,
      kcalPerEx: 56,
      minPerEx: 5.5
    },
    expert: {
      id: 'expert',
      label: 'Эксперт',
      sets: 4,
      reps: '15–20 повторений',
      restMultiplier: 0.85,
      kcalPerEx: 72,
      minPerEx: 6.5
    }
  };

  const GOALS = {
    comeback: {
      id: 'comeback',
      label: 'Прийти в форму после перерыва',
      shortLabel: 'Возвращение в форму',
      desc: 'Мягкий вход, контроль техники и плавный рост выносливости',
      defaultStage: 1,
      setsDelta: -1,
      kcalMult: 0.9,
      exerciseCount: 4,
      preferredOrder: [
        'bodyweight_squat',
        'glute_bridge',
        'band_row',
        'pushups',
        'jumping_jacks',
        'plank_ankle_taps'
      ]
    },
    weight_loss: {
      id: 'weight_loss',
      label: 'Снижение веса и рельеф',
      shortLabel: 'Снижение веса и рельеф',
      desc: 'Высокий темп, круговая плотность и активный расход калорий',
      defaultStage: 1,
      setsDelta: 0,
      kcalMult: 1.2,
      exerciseCount: 6,
      preferredOrder: [
        'jump_rope_intervals',
        'goblet_squat',
        'lunges_dumbbells',
        'pushups',
        'bent_over_row',
        'plank_ankle_taps',
        'jumping_jacks'
      ]
    },
    toning: {
      id: 'toning',
      label: 'Тонус и подтянутое тело',
      shortLabel: 'Тонус и подтянутое тело',
      desc: 'Сбалансированная нагрузка на мышцы, осанку и плотность тела',
      defaultStage: 1,
      setsDelta: 0,
      kcalMult: 1.0,
      exerciseCount: 5,
      preferredOrder: [
        'goblet_squat',
        'glute_bridge',
        'band_row',
        'floor_press',
        'lunges_dumbbells',
        'plank_ankle_taps'
      ]
    },
    strength: {
      id: 'strength',
      label: 'Сила и мышечный тонус',
      shortLabel: 'Сила и мышечный тонус',
      desc: 'Базовые движения, больше подходов и акцент на силовую отдачу',
      defaultStage: 1,
      setsDelta: 1,
      kcalMult: 1.1,
      exerciseCount: 5,
      preferredOrder: [
        'romanian_deadlift',
        'goblet_squat',
        'floor_press',
        'bent_over_row',
        'overhead_press',
        'plank_ankle_taps'
      ]
    }
  };

  function youtubeSearchUrl(query) {
    return `https://www.youtube.com/results?search_query=${encodeURIComponent(query)}`;
  }

  function makeStickSvg(pose) {
    return `
      <svg viewBox="0 0 260 150" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="floorG" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stop-color="var(--accent-lime)" stop-opacity="0.05"/>
            <stop offset="50%" stop-color="var(--accent-lime)" stop-opacity="0.4"/>
            <stop offset="100%" stop-color="var(--accent-coral)" stop-opacity="0.05"/>
          </linearGradient>
        </defs>
        <line x1="24" y1="132" x2="236" y2="132" stroke="url(#floorG)" stroke-width="3" stroke-linecap="round"/>
        ${pose}
      </svg>
    `;
  }

  const EXERCISES = {
    goblet_squat: {
      id: 'goblet_squat',
      name: 'Гоблет-приседания с гантелью',
      gear: ['dumbbells_3_10'],
      fallback: 'bodyweight_squat',
      muscles: ['Квадрицепсы', 'Ягодичные', 'Мышцы кора'],
      youtubeUrl: youtubeSearchUrl('гоблет приседания с гантелью техника выполнения'),
      tips: 'Держи гантель у груди, спина нейтральная, колени идут строго по направлению носков, пятки не отрываются от пола.',
      phases: [
        {
          caption: '1. Исходное положение: стопы чуть шире плеч, гантель прижата к груди.',
          svg: makeStickSvg(`
            <circle cx="130" cy="34" r="11" fill="none" stroke="#F5F7FA" stroke-width="3.5"/>
            <line x1="130" y1="45" x2="130" y2="84" stroke="#F5F7FA" stroke-width="4" stroke-linecap="round"/>
            <polyline points="130,54 114,66 124,66" fill="none" stroke="var(--accent-lime)" stroke-width="3.5" stroke-linecap="round"/>
            <rect x="120" y="59" width="20" height="10" rx="3" fill="var(--accent-coral)"/>
            <polyline points="130,84 114,108 112,130" fill="none" stroke="#F5F7FA" stroke-width="4" stroke-linecap="round"/>
            <polyline points="130,84 146,108 148,130" fill="none" stroke="#F5F7FA" stroke-width="4" stroke-linecap="round"/>
          `)
        },
        {
          caption: '2. Амплитуда вниз: отводим таз назад и опускаемся до параллели бёдер с полом.',
          svg: makeStickSvg(`
            <circle cx="122" cy="58" r="11" fill="none" stroke="#F5F7FA" stroke-width="3.5"/>
            <line x1="122" y1="69" x2="108" y2="102" stroke="#F5F7FA" stroke-width="4" stroke-linecap="round"/>
            <rect x="118" y="76" width="20" height="10" rx="3" fill="var(--accent-coral)"/>
            <polyline points="108,102 142,102 146,130" fill="none" stroke="var(--accent-lime)" stroke-width="4" stroke-linecap="round"/>
            <polyline points="108,102 134,106 136,130" fill="none" stroke="#F5F7FA" stroke-width="3.5" stroke-linecap="round"/>
            <path d="M 88 64 L 88 96" stroke="var(--accent-coral)" stroke-width="2.5" stroke-dasharray="4 3"/>
          `)
        },
        {
          caption: '3. Фиксация и подъём: мощно толкаемся пятками вверх и прожимаем ягодицы.',
          svg: makeStickSvg(`
            <circle cx="130" cy="30" r="11" fill="none" stroke="var(--accent-lime)" stroke-width="3.5"/>
            <line x1="130" y1="41" x2="130" y2="82" stroke="var(--accent-lime)" stroke-width="4.5" stroke-linecap="round"/>
            <rect x="120" y="56" width="20" height="10" rx="3" fill="var(--accent-coral)"/>
            <polyline points="130,82 115,107 113,130" fill="none" stroke="#F5F7FA" stroke-width="4" stroke-linecap="round"/>
            <polyline points="130,82 145,107 147,130" fill="none" stroke="#F5F7FA" stroke-width="4" stroke-linecap="round"/>
          `)
        }
      ]
    },

    bodyweight_squat: {
      id: 'bodyweight_squat',
      name: 'Классические приседания с акцентом на темп',
      gear: ['bodyweight'],
      muscles: ['Квадрицепсы', 'Ягодичные', 'Задняя поверхность бедра'],
      youtubeUrl: youtubeSearchUrl('правильная техника приседаний без веса'),
      tips: 'Опускайся на 3 счёта вниз, держи паузу в нижней точке и уверенно вставай вверх.',
      phases: [
        {
          caption: '1. Исходное положение: корпус ровный, взгляд вперёд.',
          svg: makeStickSvg(`
            <circle cx="130" cy="34" r="11" fill="none" stroke="#F5F7FA" stroke-width="3.5"/>
            <line x1="130" y1="45" x2="130" y2="85" stroke="#F5F7FA" stroke-width="4"/>
            <polyline points="130,85 116,130" fill="none" stroke="#F5F7FA" stroke-width="4"/>
            <polyline points="130,85 144,130" fill="none" stroke="#F5F7FA" stroke-width="4"/>
          `)
        },
        {
          caption: '2. Нижняя точка: руки выведены вперёд для баланса, таз ниже колен.',
          svg: makeStickSvg(`
            <circle cx="118" cy="60" r="11" fill="none" stroke="#F5F7FA" stroke-width="3.5"/>
            <line x1="118" y1="71" x2="104" y2="102" stroke="#F5F7FA" stroke-width="4"/>
            <line x1="115" y1="76" x2="152" y2="76" stroke="var(--accent-lime)" stroke-width="3.5" stroke-linecap="round"/>
            <polyline points="104,102 140,102 144,130" fill="none" stroke="var(--accent-lime)" stroke-width="4"/>
          `)
        },
        {
          caption: '3. Фиксация наверху: полное выпрямление корпуса без завала поясницы.',
          svg: makeStickSvg(`
            <circle cx="130" cy="30" r="11" fill="none" stroke="var(--accent-lime)" stroke-width="3.5"/>
            <line x1="130" y1="41" x2="130" y2="84" stroke="var(--accent-lime)" stroke-width="4"/>
            <polyline points="130,84 116,130" fill="none" stroke="#F5F7FA" stroke-width="4"/>
            <polyline points="130,84 144,130" fill="none" stroke="#F5F7FA" stroke-width="4"/>
          `)
        }
      ]
    },

    romanian_deadlift: {
      id: 'romanian_deadlift',
      name: 'Румынская тяга со штангой или гантелями',
      gear: ['barbell', 'dumbbells_3_10'],
      fallback: 'glute_bridge',
      muscles: ['Задняя поверхность бедра', 'Ягодичные', 'Разгибатели спины'],
      youtubeUrl: youtubeSearchUrl('румынская тяга с гантелями или штангой техника'),
      tips: 'Движение начинается с отведения таза назад, колени чуть согнуты, снаряд скользит вдоль бёдер.',
      phases: [
        {
          caption: '1. Исходное положение: плечи расправлены, снаряд в опущенных руках у бёдер.',
          svg: makeStickSvg(`
            <circle cx="130" cy="32" r="11" fill="none" stroke="#F5F7FA" stroke-width="3.5"/>
            <line x1="130" y1="43" x2="130" y2="84" stroke="#F5F7FA" stroke-width="4"/>
            <line x1="130" y1="52" x2="130" y2="88" stroke="var(--accent-lime)" stroke-width="3.5"/>
            <circle cx="130" cy="91" r="7" fill="var(--accent-coral)"/>
            <line x1="130" y1="84" x2="124" y2="130" stroke="#F5F7FA" stroke-width="4"/>
            <line x1="130" y1="84" x2="136" y2="130" stroke="#F5F7FA" stroke-width="4"/>
          `)
        },
        {
          caption: '2. Наклон таза: спина прямая, снаряд опускается до середины голени.',
          svg: makeStickSvg(`
            <circle cx="156" cy="64" r="11" fill="none" stroke="#F5F7FA" stroke-width="3.5"/>
            <line x1="147" y1="70" x2="106" y2="86" stroke="var(--accent-lime)" stroke-width="4.5" stroke-linecap="round"/>
            <line x1="142" y1="73" x2="142" y2="112" stroke="#F5F7FA" stroke-width="3.5"/>
            <circle cx="142" cy="115" r="7" fill="var(--accent-coral)"/>
            <polyline points="106,86 116,108 118,130" fill="none" stroke="#F5F7FA" stroke-width="4"/>
          `)
        },
        {
          caption: '3. Фиксация наверху: возвращаем таз вперёд, спина остаётся собранной.',
          svg: makeStickSvg(`
            <circle cx="130" cy="30" r="11" fill="none" stroke="var(--accent-lime)" stroke-width="3.5"/>
            <line x1="130" y1="41" x2="130" y2="84" stroke="var(--accent-lime)" stroke-width="4"/>
            <circle cx="130" cy="90" r="7" fill="var(--accent-coral)"/>
            <line x1="130" y1="84" x2="125" y2="130" stroke="#F5F7FA" stroke-width="4"/>
            <line x1="130" y1="84" x2="135" y2="130" stroke="#F5F7FA" stroke-width="4"/>
          `)
        }
      ]
    },

    floor_press: {
      id: 'floor_press',
      name: 'Жим гантелей лёжа на полу',
      gear: ['dumbbells_3_10'],
      fallback: 'pushups',
      muscles: ['Грудные мышцы', 'Трицепсы', 'Передние дельты'],
      youtubeUrl: youtubeSearchUrl('жим гантелей лежа на полу техника'),
      tips: 'Локти касаются пола под углом ~45° к корпусу, в верхней точке не ударяй гантели друг о друга.',
      phases: [
        {
          caption: '1. Исходное положение: лопатки сведены на полу, локти упираются в коврик.',
          svg: makeStickSvg(`
            <circle cx="62" cy="116" r="10" fill="none" stroke="#F5F7FA" stroke-width="3.5"/>
            <line x1="72" y1="120" x2="146" y2="120" stroke="#F5F7FA" stroke-width="4.5" stroke-linecap="round"/>
            <polyline points="146,120 174,94 196,128" fill="none" stroke="#F5F7FA" stroke-width="4" stroke-linecap="round"/>
            <polyline points="92,120 82,128 82,104" fill="none" stroke="var(--accent-lime)" stroke-width="3.5"/>
            <rect x="74" y="96" width="16" height="8" rx="3" fill="var(--accent-coral)"/>
          `)
        },
        {
          caption: '2. Выжим вверх: мощно выжимаем гантели по дуге над центром груди.',
          svg: makeStickSvg(`
            <circle cx="62" cy="116" r="10" fill="none" stroke="#F5F7FA" stroke-width="3.5"/>
            <line x1="72" y1="120" x2="146" y2="120" stroke="#F5F7FA" stroke-width="4.5" stroke-linecap="round"/>
            <polyline points="146,120 174,94 196,128" fill="none" stroke="#F5F7FA" stroke-width="4"/>
            <line x1="92" y1="120" x2="92" y2="74" stroke="var(--accent-lime)" stroke-width="4" stroke-linecap="round"/>
            <rect x="82" y="66" width="20" height="8" rx="3" fill="var(--accent-coral)"/>
          `)
        },
        {
          caption: '3. Фиксация и плавный спуск: пауза вверху и подконтрольное опускание локтей.',
          svg: makeStickSvg(`
            <circle cx="62" cy="116" r="10" fill="none" stroke="var(--accent-lime)" stroke-width="3.5"/>
            <line x1="72" y1="120" x2="146" y2="120" stroke="#F5F7FA" stroke-width="4.5"/>
            <polyline points="146,120 174,94 196,128" fill="none" stroke="#F5F7FA" stroke-width="4"/>
            <line x1="92" y1="120" x2="92" y2="70" stroke="var(--accent-lime)" stroke-width="4"/>
            <rect x="82" y="62" width="20" height="8" rx="3" fill="var(--accent-coral)"/>
          `)
        }
      ]
    },

    pushups: {
      id: 'pushups',
      name: 'Отжимания от пола с контролем корпуса',
      gear: ['bodyweight'],
      muscles: ['Грудные мышцы', 'Трицепсы', 'Передние дельты', 'Кор'],
      youtubeUrl: youtubeSearchUrl('правильная техника отжиманий от пола'),
      tips: 'Тело — прямая линия от макушки до пяток, не проваливай поясницу.',
      phases: [
        {
          caption: '1. Исходное положение: упор лёжа, кисти строго под плечами.',
          svg: makeStickSvg(`
            <circle cx="186" cy="74" r="10" fill="none" stroke="#F5F7FA" stroke-width="3.5"/>
            <line x1="176" y1="80" x2="72" y2="124" stroke="#F5F7FA" stroke-width="4.5" stroke-linecap="round"/>
            <line x1="168" y1="84" x2="168" y2="129" stroke="var(--accent-lime)" stroke-width="4" stroke-linecap="round"/>
          `)
        },
        {
          caption: '2. Нижняя точка: опускаем грудь к полу, локти идут под 45° назад.',
          svg: makeStickSvg(`
            <circle cx="188" cy="104" r="10" fill="none" stroke="#F5F7FA" stroke-width="3.5"/>
            <line x1="178" y1="108" x2="72" y2="126" stroke="#F5F7FA" stroke-width="4.5" stroke-linecap="round"/>
            <polyline points="168,109 156,118 168,129" fill="none" stroke="var(--accent-coral)" stroke-width="4" stroke-linecap="round"/>
          `)
        },
        {
          caption: '3. Фиксация вверху: выжимаем корпус обратно в жёсткую планку.',
          svg: makeStickSvg(`
            <circle cx="186" cy="72" r="10" fill="none" stroke="var(--accent-lime)" stroke-width="3.5"/>
            <line x1="176" y1="78" x2="72" y2="124" stroke="var(--accent-lime)" stroke-width="4.5" stroke-linecap="round"/>
            <line x1="168" y1="82" x2="168" y2="129" stroke="var(--accent-lime)" stroke-width="4" stroke-linecap="round"/>
          `)
        }
      ]
    },

    bent_over_row: {
      id: 'bent_over_row',
      name: 'Тяга гантелей или штанги в наклоне',
      gear: ['dumbbells_3_10', 'barbell'],
      fallback: 'band_row',
      muscles: ['Широчайшие мышцы спины', 'Ромбовидные', 'Задние дельты', 'Бицепсы'],
      youtubeUrl: youtubeSearchUrl('тяга гантелей в наклоне техника спина'),
      tips: 'Тяни снаряд к поясу локтями назад, в верхней точке своди лопатки на 1 секунду.',
      phases: [
        {
          caption: '1. Исходное положение: наклон корпуса 45°, спина прямая, руки вытянуты вниз.',
          svg: makeStickSvg(`
            <circle cx="164" cy="54" r="10" fill="none" stroke="#F5F7FA" stroke-width="3.5"/>
            <line x1="156" y1="61" x2="112" y2="86" stroke="#F5F7FA" stroke-width="4.5" stroke-linecap="round"/>
            <polyline points="112,86 122,108 122,130" fill="none" stroke="#F5F7FA" stroke-width="4"/>
            <line x1="146" y1="68" x2="146" y2="106" stroke="var(--accent-lime)" stroke-width="3.5"/>
            <rect x="138" y="104" width="16" height="8" rx="3" fill="var(--accent-coral)"/>
          `)
        },
        {
          caption: '2. Тяга к поясу: ведём локти вверх вдоль корпуса, прожимая спину.',
          svg: makeStickSvg(`
            <circle cx="164" cy="54" r="10" fill="none" stroke="#F5F7FA" stroke-width="3.5"/>
            <line x1="156" y1="61" x2="112" y2="86" stroke="#F5F7FA" stroke-width="4.5"/>
            <polyline points="112,86 122,108 122,130" fill="none" stroke="#F5F7FA" stroke-width="4"/>
            <polyline points="146,68 128,54 126,80" fill="none" stroke="var(--accent-lime)" stroke-width="4" stroke-linecap="round"/>
            <rect x="118" y="78" width="16" height="8" rx="3" fill="var(--accent-coral)"/>
          `)
        },
        {
          caption: '3. Фиксация пика: пауза с приведёнными лопатками, затем плавный спуск.',
          svg: makeStickSvg(`
            <circle cx="164" cy="54" r="10" fill="none" stroke="var(--accent-lime)" stroke-width="3.5"/>
            <line x1="156" y1="61" x2="112" y2="86" stroke="#F5F7FA" stroke-width="4.5"/>
            <polyline points="112,86 122,108 122,130" fill="none" stroke="#F5F7FA" stroke-width="4"/>
            <polyline points="146,68 126,52 124,78" fill="none" stroke="var(--accent-lime)" stroke-width="4"/>
            <rect x="116" y="76" width="16" height="8" rx="3" fill="var(--accent-coral)"/>
          `)
        }
      ]
    },

    band_row: {
      id: 'band_row',
      name: 'Тяга фитнес-резинки сидя к поясу',
      gear: ['band'],
      fallback: 'pushups',
      muscles: ['Широчайшие мышцы спины', 'Средняя часть спины', 'Бицепсы'],
      youtubeUrl: youtubeSearchUrl('тяга фитнес резинки к поясу техника'),
      tips: 'Зацепи резинку за стопы, держи грудь раскрытой и своди лопатки в конце тяги.',
      phases: [
        {
          caption: '1. Исходное положение: сидя с прямой спиной, резинка слегка натянута.',
          svg: makeStickSvg(`
            <circle cx="96" cy="64" r="10" fill="none" stroke="#F5F7FA" stroke-width="3.5"/>
            <line x1="96" y1="74" x2="96" y2="122" stroke="#F5F7FA" stroke-width="4.5"/>
            <line x1="96" y1="122" x2="178" y2="122" stroke="#F5F7FA" stroke-width="4.5"/>
            <line x1="96" y1="86" x2="144" y2="96" stroke="var(--accent-lime)" stroke-width="3.5"/>
            <line x1="144" y1="96" x2="178" y2="118" stroke="var(--accent-coral)" stroke-width="2.5" stroke-dasharray="4 3"/>
          `)
        },
        {
          caption: '2. Тяга на себя: локти уходят за линию спины.',
          svg: makeStickSvg(`
            <circle cx="96" cy="64" r="10" fill="none" stroke="#F5F7FA" stroke-width="3.5"/>
            <line x1="96" y1="74" x2="96" y2="122" stroke="#F5F7FA" stroke-width="4.5"/>
            <line x1="96" y1="122" x2="178" y2="122" stroke="#F5F7FA" stroke-width="4.5"/>
            <polyline points="96,86 76,96 102,104" fill="none" stroke="var(--accent-lime)" stroke-width="4"/>
            <line x1="102" y1="104" x2="178" y2="120" stroke="var(--accent-coral)" stroke-width="2.5" stroke-dasharray="4 3"/>
          `)
        },
        {
          caption: '3. Фиксация: сведение лопаток на секунду и плавный возврат.',
          svg: makeStickSvg(`
            <circle cx="96" cy="62" r="10" fill="none" stroke="var(--accent-lime)" stroke-width="3.5"/>
            <line x1="96" y1="72" x2="96" y2="122" stroke="var(--accent-lime)" stroke-width="4.5"/>
            <line x1="96" y1="122" x2="178" y2="122" stroke="#F5F7FA" stroke-width="4.5"/>
            <polyline points="96,86 74,94 98,102" fill="none" stroke="var(--accent-lime)" stroke-width="4"/>
          `)
        }
      ]
    },

    glute_bridge: {
      id: 'glute_bridge',
      name: 'Ягодичный мостик на полу',
      gear: ['bodyweight'],
      muscles: ['Ягодичные', 'Задняя поверхность бедра', 'Кор'],
      youtubeUrl: youtubeSearchUrl('ягодичный мостик техника выполнения'),
      tips: 'Дави пятками в пол, поднимай таз до прямой линии корпуса и прожимай ягодицы вверху.',
      phases: [
        {
          caption: '1. Исходное положение: лёжа на спине, колени согнуты, стопы на ширине таза.',
          svg: makeStickSvg(`
            <circle cx="62" cy="118" r="10" fill="none" stroke="#F5F7FA" stroke-width="3.5"/>
            <line x1="72" y1="122" x2="132" y2="122" stroke="#F5F7FA" stroke-width="4.5"/>
            <polyline points="132,122 158,96 176,129" fill="none" stroke="#F5F7FA" stroke-width="4"/>
          `)
        },
        {
          caption: '2. Подъём таза: выталкиваем таз вверх до линии плечи–таз–колени.',
          svg: makeStickSvg(`
            <circle cx="62" cy="118" r="10" fill="none" stroke="#F5F7FA" stroke-width="3.5"/>
            <line x1="72" y1="120" x2="142" y2="86" stroke="var(--accent-lime)" stroke-width="4.5" stroke-linecap="round"/>
            <polyline points="142,86 164,104 176,129" fill="none" stroke="#F5F7FA" stroke-width="4"/>
          `)
        },
        {
          caption: '3. Пиковое сокращение: держим 1–2 секунды наверху без прогиба в пояснице.',
          svg: makeStickSvg(`
            <circle cx="62" cy="118" r="10" fill="none" stroke="var(--accent-lime)" stroke-width="3.5"/>
            <line x1="72" y1="120" x2="144" y2="84" stroke="var(--accent-lime)" stroke-width="5" stroke-linecap="round"/>
            <polyline points="144,84 166,104 176,129" fill="none" stroke="var(--accent-lime)" stroke-width="4"/>
          `)
        }
      ]
    },

    lunges_dumbbells: {
      id: 'lunges_dumbbells',
      name: 'Выпады назад с гантелями или без веса',
      gear: ['dumbbells_3_10'],
      fallback: 'bodyweight_squat',
      muscles: ['Квадрицепсы', 'Ягодичные', 'Стабилизаторы корпуса'],
      youtubeUrl: youtubeSearchUrl('обратные выпады с гантелями техника'),
      tips: 'Шаг назад мягкий, корпус держи ровно, переднее колено над центром стопы.',
      phases: [
        {
          caption: '1. Исходное положение: стопы вместе, корпус собран.',
          svg: makeStickSvg(`
            <circle cx="130" cy="32" r="11" fill="none" stroke="#F5F7FA" stroke-width="3.5"/>
            <line x1="130" y1="43" x2="130" y2="85" stroke="#F5F7FA" stroke-width="4"/>
            <line x1="130" y1="85" x2="124" y2="130" stroke="#F5F7FA" stroke-width="4"/>
            <line x1="130" y1="85" x2="136" y2="130" stroke="#F5F7FA" stroke-width="4"/>
          `)
        },
        {
          caption: '2. Шаг назад и присед: оба колена сгибаются примерно под 90°.',
          svg: makeStickSvg(`
            <circle cx="130" cy="52" r="11" fill="none" stroke="#F5F7FA" stroke-width="3.5"/>
            <line x1="130" y1="63" x2="126" y2="94" stroke="#F5F7FA" stroke-width="4"/>
            <polyline points="126,94 148,104 150,130" fill="none" stroke="var(--accent-lime)" stroke-width="4"/>
            <polyline points="126,94 98,108 86,128" fill="none" stroke="var(--accent-coral)" stroke-width="4"/>
          `)
        },
        {
          caption: '3. Возврат: отталкиваемся передней ногой в исходную стойку.',
          svg: makeStickSvg(`
            <circle cx="130" cy="30" r="11" fill="none" stroke="var(--accent-lime)" stroke-width="3.5"/>
            <line x1="130" y1="41" x2="130" y2="84" stroke="var(--accent-lime)" stroke-width="4"/>
            <line x1="130" y1="84" x2="125" y2="130" stroke="#F5F7FA" stroke-width="4"/>
            <line x1="130" y1="84" x2="135" y2="130" stroke="#F5F7FA" stroke-width="4"/>
          `)
        }
      ]
    },

    overhead_press: {
      id: 'overhead_press',
      name: 'Жим гантелей стоя над головой',
      gear: ['dumbbells_3_10'],
      fallback: 'pushups',
      muscles: ['Дельтовидные мышцы', 'Трицепсы', 'Мышцы кора'],
      youtubeUrl: youtubeSearchUrl('жим гантелей стоя над головой плечи техника'),
      tips: 'Напряги пресс и ягодицы, не прогибай поясницу при выжимании гантелей вверх.',
      phases: [
        {
          caption: '1. Исходное положение: гантели на уровне плеч, локти слегка впереди корпуса.',
          svg: makeStickSvg(`
            <circle cx="130" cy="36" r="11" fill="none" stroke="#F5F7FA" stroke-width="3.5"/>
            <line x1="130" y1="47" x2="130" y2="88" stroke="#F5F7FA" stroke-width="4"/>
            <polyline points="130,54 112,50 112,38" fill="none" stroke="var(--accent-lime)" stroke-width="3.5"/>
            <polyline points="130,54 148,50 148,38" fill="none" stroke="var(--accent-lime)" stroke-width="3.5"/>
            <line x1="130" y1="88" x2="118" y2="130" stroke="#F5F7FA" stroke-width="4"/>
            <line x1="130" y1="88" x2="142" y2="130" stroke="#F5F7FA" stroke-width="4"/>
          `)
        },
        {
          caption: '2. Жим вверх: выжимаем гантели вверх, голова чуть проходит вперёд.',
          svg: makeStickSvg(`
            <circle cx="130" cy="38" r="11" fill="none" stroke="#F5F7FA" stroke-width="3.5"/>
            <line x1="130" y1="49" x2="130" y2="88" stroke="#F5F7FA" stroke-width="4"/>
            <line x1="116" y1="52" x2="116" y2="18" stroke="var(--accent-lime)" stroke-width="3.5"/>
            <line x1="144" y1="52" x2="144" y2="18" stroke="var(--accent-lime)" stroke-width="3.5"/>
            <line x1="130" y1="88" x2="118" y2="130" stroke="#F5F7FA" stroke-width="4"/>
            <line x1="130" y1="88" x2="142" y2="130" stroke="#F5F7FA" stroke-width="4"/>
          `)
        },
        {
          caption: '3. Фиксация и опускание: руки выпрямлены, затем плавно возвращаем к плечам.',
          svg: makeStickSvg(`
            <circle cx="130" cy="36" r="11" fill="none" stroke="var(--accent-lime)" stroke-width="3.5"/>
            <line x1="130" y1="47" x2="130" y2="88" stroke="var(--accent-lime)" stroke-width="4"/>
            <line x1="118" y1="52" x2="118" y2="16" stroke="var(--accent-lime)" stroke-width="3.5"/>
            <line x1="142" y1="52" x2="142" y2="16" stroke="var(--accent-lime)" stroke-width="3.5"/>
            <line x1="130" y1="88" x2="118" y2="130" stroke="#F5F7FA" stroke-width="4"/>
            <line x1="130" y1="88" x2="142" y2="130" stroke="#F5F7FA" stroke-width="4"/>
          `)
        }
      ]
    },

    jump_rope_intervals: {
      id: 'jump_rope_intervals',
      name: 'Прыжки на скакалке в интервальном темпе',
      gear: ['jump_rope'],
      fallback: 'jumping_jacks',
      muscles: ['Икроножные', 'Квадрицепсы', 'Сердечно-сосудистая система'],
      youtubeUrl: youtubeSearchUrl('прыжки на скакалке техника кардио'),
      tips: 'Прыгай мягко на носках, работай кистями, а не всем плечом.',
      phases: [
        {
          caption: '1. Исходное положение: локти у корпуса, взгляд прямо.',
          svg: makeStickSvg(`
            <circle cx="130" cy="34" r="11" fill="none" stroke="#F5F7FA" stroke-width="3.5"/>
            <line x1="130" y1="45" x2="130" y2="86" stroke="#F5F7FA" stroke-width="4"/>
            <line x1="130" y1="86" x2="122" y2="130" stroke="#F5F7FA" stroke-width="4"/>
            <line x1="130" y1="86" x2="138" y2="130" stroke="#F5F7FA" stroke-width="4"/>
          `)
        },
        {
          caption: '2. Лёгкий отскок: мягкий прыжок на 2–3 см от пола.',
          svg: makeStickSvg(`
            <circle cx="130" cy="26" r="11" fill="none" stroke="var(--accent-lime)" stroke-width="3.5"/>
            <line x1="130" y1="37" x2="130" y2="78" stroke="var(--accent-lime)" stroke-width="4"/>
            <polyline points="130,78 120,104 122,122" fill="none" stroke="#F5F7FA" stroke-width="4"/>
            <polyline points="130,78 140,104 138,122" fill="none" stroke="#F5F7FA" stroke-width="4"/>
          `)
        },
        {
          caption: '3. Ровный ритм: сохраняем дыхание и темп до конца подхода.',
          svg: makeStickSvg(`
            <circle cx="130" cy="30" r="11" fill="none" stroke="var(--accent-coral)" stroke-width="3.5"/>
            <line x1="130" y1="41" x2="130" y2="82" stroke="#F5F7FA" stroke-width="4"/>
            <line x1="130" y1="82" x2="122" y2="128" stroke="#F5F7FA" stroke-width="4"/>
            <line x1="130" y1="82" x2="138" y2="128" stroke="#F5F7FA" stroke-width="4"/>
          `)
        }
      ]
    },

    jumping_jacks: {
      id: 'jumping_jacks',
      name: 'Прыжки «Джампинг Джек»',
      gear: ['bodyweight'],
      muscles: ['Дельтовидные', 'Ноги', 'Кардио-выносливость'],
      youtubeUrl: youtubeSearchUrl('jumping jacks техника упражнение'),
      tips: 'Приземляйся мягко на переднюю часть стопы, синхронизируя руки и ноги.',
      phases: [
        {
          caption: '1. Исходное положение: ноги вместе, руки вдоль корпуса.',
          svg: makeStickSvg(`
            <circle cx="130" cy="32" r="11" fill="none" stroke="#F5F7FA" stroke-width="3.5"/>
            <line x1="130" y1="43" x2="130" y2="84" stroke="#F5F7FA" stroke-width="4"/>
            <line x1="130" y1="52" x2="116" y2="86" stroke="#F5F7FA" stroke-width="3.5"/>
            <line x1="130" y1="52" x2="144" y2="86" stroke="#F5F7FA" stroke-width="3.5"/>
            <line x1="130" y1="84" x2="123" y2="130" stroke="#F5F7FA" stroke-width="4"/>
            <line x1="130" y1="84" x2="137" y2="130" stroke="#F5F7FA" stroke-width="4"/>
          `)
        },
        {
          caption: '2. Раскрытие: ноги врозь, руки вверх.',
          svg: makeStickSvg(`
            <circle cx="130" cy="30" r="11" fill="none" stroke="var(--accent-lime)" stroke-width="3.5"/>
            <line x1="130" y1="41" x2="130" y2="80" stroke="var(--accent-lime)" stroke-width="4"/>
            <line x1="130" y1="50" x2="96" y2="22" stroke="var(--accent-lime)" stroke-width="3.5"/>
            <line x1="130" y1="50" x2="164" y2="22" stroke="var(--accent-lime)" stroke-width="3.5"/>
            <line x1="130" y1="80" x2="96" y2="128" stroke="var(--accent-coral)" stroke-width="4"/>
            <line x1="130" y1="80" x2="164" y2="128" stroke="var(--accent-coral)" stroke-width="4"/>
          `)
        },
        {
          caption: '3. Возврат: мягко собираем ноги и руки в темпе.',
          svg: makeStickSvg(`
            <circle cx="130" cy="32" r="11" fill="none" stroke="#F5F7FA" stroke-width="3.5"/>
            <line x1="130" y1="43" x2="130" y2="84" stroke="#F5F7FA" stroke-width="4"/>
            <line x1="130" y1="84" x2="123" y2="130" stroke="#F5F7FA" stroke-width="4"/>
            <line x1="130" y1="84" x2="137" y2="130" stroke="#F5F7FA" stroke-width="4"/>
          `)
        }
      ]
    },

    plank_ankle_taps: {
      id: 'plank_ankle_taps',
      name: 'Планка с касанием стоп / корпуса',
      gear: ['bodyweight'],
      muscles: ['Прямая и косые мышцы живота', 'Плечевой пояс', 'Стабилизаторы'],
      youtubeUrl: youtubeSearchUrl('планка с касанием стоп техника пресс'),
      tips: 'Не поднимай таз слишком высоко и не раскачивай корпус из стороны в сторону.',
      phases: [
        {
          caption: '1. Исходное положение: высокая планка, ладони под плечами.',
          svg: makeStickSvg(`
            <circle cx="186" cy="74" r="10" fill="none" stroke="#F5F7FA" stroke-width="3.5"/>
            <line x1="176" y1="80" x2="72" y2="124" stroke="#F5F7FA" stroke-width="4.5"/>
            <line x1="168" y1="84" x2="168" y2="129" stroke="var(--accent-lime)" stroke-width="4"/>
          `)
        },
        {
          caption: '2. Касание: подтягиваем таз и касаемся противоположной стороны.',
          svg: makeStickSvg(`
            <circle cx="176" cy="64" r="10" fill="none" stroke="var(--accent-lime)" stroke-width="3.5"/>
            <polyline points="168,70 124,62 76,122" fill="none" stroke="var(--accent-lime)" stroke-width="4.5"/>
            <line x1="160" y1="74" x2="160" y2="129" stroke="#F5F7FA" stroke-width="4"/>
          `)
        },
        {
          caption: '3. Стабилизация: возвращаемся в ровную планку без прогиба поясницы.',
          svg: makeStickSvg(`
            <circle cx="186" cy="74" r="10" fill="none" stroke="#F5F7FA" stroke-width="3.5"/>
            <line x1="176" y1="80" x2="72" y2="124" stroke="#F5F7FA" stroke-width="4.5"/>
            <line x1="168" y1="84" x2="168" y2="129" stroke="var(--accent-lime)" stroke-width="4"/>
          `)
        }
      ]
    }
  };

  const WARMUP_STEPS = [
    {
      id: 'warmup_neck_shoulders',
      name: 'Суставная разминка шеи и плеч',
      durationSec: 45,
      muscles: ['Шейный отдел', 'Плечевой пояс'],
      youtubeUrl: youtubeSearchUrl('разминка шеи и плеч перед тренировкой'),
      tips: 'Плавные круговые движения без рывков и боли.',
      phases: EXERCISES.overhead_press.phases
    },
    {
      id: 'warmup_hips_thoracic',
      name: 'Раскрытие тазобедренных и грудного отдела',
      durationSec: 45,
      muscles: ['Тазобедренные суставы', 'Спина'],
      youtubeUrl: youtubeSearchUrl('динамическая разминка тазобедренных суставов'),
      tips: 'Дыши ровно и расширяй амплитуду постепенно.',
      phases: EXERCISES.bodyweight_squat.phases
    },
    {
      id: 'warmup_cardio_pulse',
      name: 'Лёгкий разгон пульса на месте',
      durationSec: 45,
      muscles: ['Ноги', 'Сердечно-сосудистая система'],
      youtubeUrl: youtubeSearchUrl('разминка перед тренировкой на месте'),
      tips: 'Подготовь мышцы и связки к основной работе.',
      phases: EXERCISES.jumping_jacks.phases
    }
  ];

  function resolveExercise(exId, inventorySet) {
    const base = EXERCISES[exId] || EXERCISES.bodyweight_squat;
    const requiredGear = base.gear || ['bodyweight'];
    const hasGear =
      requiredGear.includes('bodyweight') ||
      requiredGear.some((g) => inventorySet.has(g));

    if (hasGear) return base;
    if (base.fallback && EXERCISES[base.fallback]) {
      return EXERCISES[base.fallback];
    }
    return EXERCISES.bodyweight_squat;
  }

  function buildWorkoutForGoal({
    goalId = 'toning',
    stage = 1,
    level = 'experienced',
    dayIndex = 0,
    inventory = []
  }) {
    const goal = GOALS[goalId] || GOALS.toning;
    const lvlCfg = LEVEL_CONFIGS[level] || LEVEL_CONFIGS.experienced;
    const invSet = new Set(Array.isArray(inventory) ? inventory : []);

    const orderedIds = [...goal.preferredOrder];
    if (dayIndex % 2 === 1) {
      orderedIds.reverse();
    }

    const picked = [];
    const seen = new Set();
    for (const id of orderedIds) {
      const resolved = resolveExercise(id, invSet);
      if (!seen.has(resolved.id)) {
        seen.add(resolved.id);
        picked.push(resolved);
      }
      if (picked.length >= goal.exerciseCount) break;
    }

    const setsPerExercise = Math.max(2, lvlCfg.sets + (goal.setsDelta || 0) + (stage >= 3 ? 1 : 0));
    const estDurationMin = Math.max(
      12,
      Math.round(picked.length * lvlCfg.minPerEx * (0.9 + stage * 0.08))
    );
    const estKcal = Math.max(
      90,
      Math.round(picked.length * lvlCfg.kcalPerEx * (goal.kcalMult || 1) * (0.92 + stage * 0.07))
    );

    const musclesSet = new Set();
    const gearSet = new Set();
    picked.forEach((ex) => {
      (ex.muscles || []).forEach((m) => musclesSet.add(m));
      (ex.gear || ['bodyweight']).forEach((g) => {
        if (g === 'bodyweight' && invSet.size > 0) return;
        gearSet.add(GEAR_LABELS[g] || g);
      });
    });

    if (gearSet.size === 0) {
      gearSet.add(GEAR_LABELS.bodyweight);
    }

    const dayLetter = dayIndex % 2 === 0 ? 'А' : 'Б';

    return {
      goal,
      lvlCfg,
      stage,
      dayIndex,
      title: `День ${dayLetter} · ${goal.shortLabel}`,
      exercises: picked,
      setsPerExercise,
      estDurationMin,
      estKcal,
      musclesSummary: Array.from(musclesSet).slice(0, 5),
      gearList: Array.from(gearSet)
    };
  }

  function getRecommendedWeightHint(exercise, level = 'experienced', inventory = []) {
    const invSet = new Set(Array.isArray(inventory) ? inventory : []);
    const gear = exercise.gear || ['bodyweight'];
    const isBodyweightOnly = gear.length === 1 && gear[0] === 'bodyweight';
    const hasMatchingGear = isBodyweightOnly || gear.some((g) => invSet.has(g));

    if (isBodyweightOnly || !hasMatchingGear) {
      if (level === 'beginner') return 'Вес: свой вес · плавный темп, без отказа';
      if (level === 'expert') return 'Вес: свой вес · пауза внизу или утяжелитель';
      return 'Вес: свой вес · ровный темп и контроль амплитуды';
    }

    if (gear.includes('barbell')) {
      if (level === 'beginner') return 'Вес: пустой гриф (20 кг) или лёгкий снаряд для техники';
      if (level === 'expert') return 'Вес: рабочий вес 65–80% от максимума (в запас 1–2 повт.)';
      return 'Вес: средний рабочий вес — в запас 2 повторения';
    }

    if (gear.includes('dumbbells_3_10')) {
      if (level === 'beginner') return 'Вес: гантели 3–5 кг на чистую технику';
      if (level === 'expert') return 'Вес: гантели 8–10+ кг с жёстким корпусом';
      return 'Вес: гантели 5–8 кг (последние повторения с усилием)';
    }

    if (gear.includes('band')) {
      if (level === 'beginner') return 'Нагрузка: резинка лёгкого или среднего натяжения';
      if (level === 'expert') return 'Нагрузка: тугая резинка или двойное натяжение в пике';
      return 'Нагрузка: среднее/тугое натяжение с фиксацией 1 сек';
    }

    if (gear.includes('jump_rope')) {
      if (level === 'beginner') return 'Нагрузка: мягкий ритм без спешки (свой вес)';
      if (level === 'expert') return 'Нагрузка: высокий темп и интервальные ускорения';
      return 'Нагрузка: ровный бодрый темп на носках';
    }

    return 'Вес: рабочий темп без потери техники';
  }

  window.RitmCatalog = {
    GEAR_LABELS,
    LEVEL_CONFIGS,
    GOALS,
    EXERCISES,
    WARMUP_STEPS,
    buildWorkoutForGoal,
    getRecommendedWeightHint
  };
})();
