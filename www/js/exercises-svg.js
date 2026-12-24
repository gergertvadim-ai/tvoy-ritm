(function () {
  const GEAR_LABELS = {
    dumbbells_3_10: 'Гантели (3–10 кг)',
    barbell: 'Штанга / гриф',
    jump_rope: 'Скакалка',
    band: 'Фитнес-резинка',
    ankle_weights_1: 'Утяжелители 1 кг',
    pullup_bar: 'Турник',
    bodyweight: 'Без инвентаря'
  };

  const LEVEL_CONFIGS = {
    beginner: {
      id: 'beginner',
      label: 'Новичок',
      sets: 3,
      reps: '10–12 повторений',
      restMultiplier: 1.15,
      kcalPerEx: 28,
      minPerEx: 4.5
    },
    experienced: {
      id: 'experienced',
      label: 'Опытный',
      sets: 4,
      reps: '12–15 повторений',
      restMultiplier: 1.0,
      kcalPerEx: 36,
      minPerEx: 5.5
    },
    expert: {
      id: 'expert',
      label: 'Эксперт',
      sets: 4,
      reps: '15–20 повторений',
      restMultiplier: 0.85,
      kcalPerEx: 45,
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
      exerciseCount: 4
    },
    weight_loss: {
      id: 'weight_loss',
      label: 'Снижение веса и рельеф',
      shortLabel: 'Снижение веса и рельеф',
      desc: 'Высокий темп, круговая плотность и активный расход калорий',
      defaultStage: 1,
      setsDelta: 0,
      kcalMult: 1.2,
      exerciseCount: 6
    },
    toning: {
      id: 'toning',
      label: 'Тонус и подтянутое тело',
      shortLabel: 'Тонус и подтянутое тело',
      desc: 'Сбалансированная нагрузка на мышцы, осанку и плотность тела',
      defaultStage: 1,
      setsDelta: 0,
      kcalMult: 1.0,
      exerciseCount: 5
    },
    strength: {
      id: 'strength',
      label: 'Сила и мышечный тонус',
      shortLabel: 'Сила и мышечный тонус',
      desc: 'Базовые движения, больше подходов и акцент на силовую отдачу',
      defaultStage: 1,
      setsDelta: 1,
      kcalMult: 1.1,
      exerciseCount: 5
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
      genderFocus: 'all',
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

    sumo_squat_glutes: {
      id: 'sumo_squat_glutes',
      name: 'Приседания «Плие / Сумо» с акцентом на ягодицы и бёдра',
      gear: ['dumbbells_3_10', 'bodyweight'],
      fallback: 'bodyweight_squat',
      genderFocus: 'female',
      muscles: ['Ягодичные', 'Внутренняя поверхность бедра', 'Квадрицепсы'],
      youtubeUrl: youtubeSearchUrl('приседания плие сумо с гантелью ягодицы техника'),
      tips: 'Поставь стопы широко, носки разверни на 45°, корпус держи почти вертикально, в верхней точке сжимай ягодицы.',
      phases: [
        {
          caption: '1. Исходное положение: широкая постановка стоп, носки развёрнуты в стороны.',
          svg: makeStickSvg(`
            <circle cx="130" cy="34" r="11" fill="none" stroke="#F5F7FA" stroke-width="3.5"/>
            <line x1="130" y1="45" x2="130" y2="84" stroke="#F5F7FA" stroke-width="4"/>
            <line x1="130" y1="56" x2="130" y2="90" stroke="var(--accent-lime)" stroke-width="3.5"/>
            <rect x="123" y="88" width="14" height="10" rx="3" fill="var(--accent-coral)"/>
            <polyline points="130,84 102,108 94,130" fill="none" stroke="#F5F7FA" stroke-width="4"/>
            <polyline points="130,84 158,108 166,130" fill="none" stroke="#F5F7FA" stroke-width="4"/>
          `)
        },
        {
          caption: '2. Опускание вниз: колени расходятся строго по линии носков до параллели с полом.',
          svg: makeStickSvg(`
            <circle cx="130" cy="58" r="11" fill="none" stroke="#F5F7FA" stroke-width="3.5"/>
            <line x1="130" y1="69" x2="130" y2="102" stroke="#F5F7FA" stroke-width="4"/>
            <rect x="123" y="96" width="14" height="10" rx="3" fill="var(--accent-coral)"/>
            <polyline points="130,102 96,104 94,130" fill="none" stroke="var(--accent-lime)" stroke-width="4"/>
            <polyline points="130,102 164,104 166,130" fill="none" stroke="var(--accent-lime)" stroke-width="4"/>
          `)
        },
        {
          caption: '3. Подъём через пятки с акцентом на приводящие мышцы бедра и ягодицы.',
          svg: makeStickSvg(`
            <circle cx="130" cy="32" r="11" fill="none" stroke="var(--accent-lime)" stroke-width="3.5"/>
            <line x1="130" y1="43" x2="130" y2="84" stroke="var(--accent-lime)" stroke-width="4"/>
            <polyline points="130,84 102,108 94,130" fill="none" stroke="#F5F7FA" stroke-width="4"/>
            <polyline points="130,84 158,108 166,130" fill="none" stroke="#F5F7FA" stroke-width="4"/>
          `)
        }
      ]
    },

    bodyweight_squat: {
      id: 'bodyweight_squat',
      name: 'Классические приседания с акцентом на темп',
      gear: ['bodyweight'],
      genderFocus: 'all',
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
      genderFocus: 'all',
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

    glute_bridge: {
      id: 'glute_bridge',
      name: 'Ягодичный мостик на полу',
      gear: ['bodyweight'],
      genderFocus: 'female',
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

    weighted_glute_bridge: {
      id: 'weighted_glute_bridge',
      name: 'Ягодичный мостик с весом на тазу',
      gear: ['dumbbells_3_10', 'barbell'],
      fallback: 'glute_bridge',
      genderFocus: 'female',
      muscles: ['Большая ягодичная', 'Задняя поверхность бедра', 'Кор'],
      youtubeUrl: youtubeSearchUrl('ягодичный мостик с гантелью или штангой техника'),
      tips: 'Придерживай гантель или гриф руками на сгибе бедра, не переразгибай поясницу в верхней точке.',
      phases: [
        {
          caption: '1. Исходное положение: снаряд зафиксирован на тазовых костях, стопы плотно на полу.',
          svg: makeStickSvg(`
            <circle cx="62" cy="118" r="10" fill="none" stroke="#F5F7FA" stroke-width="3.5"/>
            <line x1="72" y1="122" x2="132" y2="122" stroke="#F5F7FA" stroke-width="4.5"/>
            <rect x="122" y="110" width="18" height="9" rx="3" fill="var(--accent-coral)"/>
            <polyline points="132,122 158,96 176,129" fill="none" stroke="#F5F7FA" stroke-width="4"/>
          `)
        },
        {
          caption: '2. Мощный жим тазом вверх с опорой на пятки.',
          svg: makeStickSvg(`
            <circle cx="62" cy="118" r="10" fill="none" stroke="#F5F7FA" stroke-width="3.5"/>
            <line x1="72" y1="120" x2="142" y2="86" stroke="var(--accent-lime)" stroke-width="4.5"/>
            <rect x="132" y="75" width="18" height="9" rx="3" fill="var(--accent-coral)"/>
            <polyline points="142,86 164,104 176,129" fill="none" stroke="#F5F7FA" stroke-width="4"/>
          `)
        },
        {
          caption: '3. Пауза 2 секунды наверху и подконтрольное опускание таза.',
          svg: makeStickSvg(`
            <circle cx="62" cy="118" r="10" fill="none" stroke="var(--accent-lime)" stroke-width="3.5"/>
            <line x1="72" y1="120" x2="144" y2="84" stroke="var(--accent-lime)" stroke-width="5"/>
            <rect x="134" y="73" width="18" height="9" rx="3" fill="var(--accent-coral)"/>
            <polyline points="144,84 166,104 176,129" fill="none" stroke="var(--accent-lime)" stroke-width="4"/>
          `)
        }
      ]
    },

    lunges_dumbbells: {
      id: 'lunges_dumbbells',
      name: 'Выпады назад с гантелями',
      gear: ['dumbbells_3_10'],
      fallback: 'reverse_lunges_bw',
      genderFocus: 'all',
      muscles: ['Квадрицепсы', 'Ягодичные', 'Стабилизаторы корпуса'],
      youtubeUrl: youtubeSearchUrl('обратные выпады с гантелями техника'),
      tips: 'Шаг назад мягкий, корпус держи ровно, переднее колено над центром стопы.',
      phases: [
        {
          caption: '1. Исходное положение: гантели в опущенных руках вдоль корпуса.',
          svg: makeStickSvg(`
            <circle cx="130" cy="32" r="11" fill="none" stroke="#F5F7FA" stroke-width="3.5"/>
            <line x1="130" y1="43" x2="130" y2="85" stroke="#F5F7FA" stroke-width="4"/>
            <rect x="115" y="76" width="8" height="14" rx="2" fill="var(--accent-coral)"/>
            <rect x="137" y="76" width="8" height="14" rx="2" fill="var(--accent-coral)"/>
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

    reverse_lunges_bw: {
      id: 'reverse_lunges_bw',
      name: 'Обратные выпады без веса с контролем баланса',
      gear: ['bodyweight'],
      genderFocus: 'all',
      muscles: ['Квадрицепсы', 'Ягодичные', 'Мышцы кора'],
      youtubeUrl: youtubeSearchUrl('обратные выпады без веса техника'),
      tips: 'Держи таз закрытым, не заваливай переднее колено внутрь.',
      phases: [
        {
          caption: '1. Исходное положение: стопы на ширине таза, корпус ровный.',
          svg: makeStickSvg(`
            <circle cx="130" cy="32" r="11" fill="none" stroke="#F5F7FA" stroke-width="3.5"/>
            <line x1="130" y1="43" x2="130" y2="85" stroke="#F5F7FA" stroke-width="4"/>
            <line x1="130" y1="85" x2="124" y2="130" stroke="#F5F7FA" stroke-width="4"/>
            <line x1="130" y1="85" x2="136" y2="130" stroke="#F5F7FA" stroke-width="4"/>
          `)
        },
        {
          caption: '2. Шаг назад и опускание: оба колена сгибаются под углом ~90°.',
          svg: makeStickSvg(`
            <circle cx="130" cy="52" r="11" fill="none" stroke="#F5F7FA" stroke-width="3.5"/>
            <line x1="130" y1="63" x2="126" y2="94" stroke="#F5F7FA" stroke-width="4"/>
            <polyline points="126,94 148,104 150,130" fill="none" stroke="var(--accent-lime)" stroke-width="4"/>
            <polyline points="126,94 98,108 86,128" fill="none" stroke="var(--accent-coral)" stroke-width="4"/>
          `)
        },
        {
          caption: '3. Подъём через переднюю пятку в исходную стойку.',
          svg: makeStickSvg(`
            <circle cx="130" cy="30" r="11" fill="none" stroke="var(--accent-lime)" stroke-width="3.5"/>
            <line x1="130" y1="41" x2="130" y2="84" stroke="var(--accent-lime)" stroke-width="4"/>
            <line x1="130" y1="84" x2="125" y2="130" stroke="#F5F7FA" stroke-width="4"/>
            <line x1="130" y1="84" x2="135" y2="130" stroke="#F5F7FA" stroke-width="4"/>
          `)
        }
      ]
    },

    donkey_kicks_ankle: {
      id: 'donkey_kicks_ankle',
      name: 'Отведения ноги назад в упоре на четвереньках',
      gear: ['ankle_weights_1', 'band'],
      fallback: 'glute_bridge',
      genderFocus: 'female',
      muscles: ['Большая и средняя ягодичные', 'Кор'],
      youtubeUrl: youtubeSearchUrl('отведение ноги назад на четвереньках ягодицы техника'),
      tips: 'Не прогибай поясницу при подъёме пятки вверх, работай строго за счёт сокращения ягодицы.',
      phases: [
        {
          caption: '1. Исходное положение: упор на ладони и колени, спина нейтральная.',
          svg: makeStickSvg(`
            <circle cx="174" cy="78" r="10" fill="none" stroke="#F5F7FA" stroke-width="3.5"/>
            <line x1="164" y1="84" x2="102" y2="88" stroke="#F5F7FA" stroke-width="4.5"/>
            <line x1="156" y1="85" x2="156" y2="129" stroke="#F5F7FA" stroke-width="4"/>
            <polyline points="102,88 102,129 82,129" fill="none" stroke="#F5F7FA" stroke-width="4"/>
          `)
        },
        {
          caption: '2. Толчок пяткой вверх: бедро поднимается до параллели с полом или чуть выше.',
          svg: makeStickSvg(`
            <circle cx="174" cy="78" r="10" fill="none" stroke="#F5F7FA" stroke-width="3.5"/>
            <line x1="164" y1="84" x2="102" y2="88" stroke="#F5F7FA" stroke-width="4.5"/>
            <line x1="156" y1="85" x2="156" y2="129" stroke="#F5F7FA" stroke-width="4"/>
            <polyline points="102,88 68,68 62,46" fill="none" stroke="var(--accent-lime)" stroke-width="4.5" stroke-linecap="round"/>
            <circle cx="62" cy="54" r="5" fill="var(--accent-coral)"/>
          `)
        },
        {
          caption: '3. Пиковая фиксация на 1 секунду и плавный возврат без касания пола.',
          svg: makeStickSvg(`
            <circle cx="174" cy="78" r="10" fill="none" stroke="var(--accent-lime)" stroke-width="3.5"/>
            <line x1="164" y1="84" x2="102" y2="88" stroke="var(--accent-lime)" stroke-width="4.5"/>
            <line x1="156" y1="85" x2="156" y2="129" stroke="#F5F7FA" stroke-width="4"/>
            <polyline points="102,88 66,64 60,42" fill="none" stroke="var(--accent-lime)" stroke-width="4.5"/>
          `)
        }
      ]
    },

    side_leg_raises_band: {
      id: 'side_leg_raises_band',
      name: 'Отведение бедра в сторону с резинкой или утяжелителями',
      gear: ['band', 'ankle_weights_1'],
      fallback: 'glute_bridge',
      genderFocus: 'female',
      muscles: ['Средняя ягодичная', 'Внешняя поверхность бедра', 'Кор'],
      youtubeUrl: youtubeSearchUrl('отведение ноги в сторону с фитнес резинкой техника'),
      tips: 'Носок рабочей ноги смотрит строго вперёд, корпус не заваливается в сторону.',
      phases: [
        {
          caption: '1. Исходное положение: стойка прямо или лёжа на боку, резинка над коленями.',
          svg: makeStickSvg(`
            <circle cx="130" cy="32" r="11" fill="none" stroke="#F5F7FA" stroke-width="3.5"/>
            <line x1="130" y1="43" x2="130" y2="84" stroke="#F5F7FA" stroke-width="4"/>
            <line x1="130" y1="84" x2="124" y2="130" stroke="#F5F7FA" stroke-width="4"/>
            <line x1="130" y1="84" x2="136" y2="130" stroke="#F5F7FA" stroke-width="4"/>
            <line x1="120" y1="102" x2="140" y2="102" stroke="var(--accent-coral)" stroke-width="4"/>
          `)
        },
        {
          caption: '2. Отведение ноги в сторону с преодолением сопротивления резинки.',
          svg: makeStickSvg(`
            <circle cx="130" cy="32" r="11" fill="none" stroke="#F5F7FA" stroke-width="3.5"/>
            <line x1="130" y1="43" x2="130" y2="84" stroke="#F5F7FA" stroke-width="4"/>
            <line x1="130" y1="84" x2="124" y2="130" stroke="#F5F7FA" stroke-width="4"/>
            <line x1="130" y1="84" x2="168" y2="112" stroke="var(--accent-lime)" stroke-width="4.5" stroke-linecap="round"/>
            <line x1="126" y1="102" x2="152" y2="98" stroke="var(--accent-coral)" stroke-width="4"/>
          `)
        },
        {
          caption: '3. Контролируемое возвращение ноги в исходную позицию.',
          svg: makeStickSvg(`
            <circle cx="130" cy="32" r="11" fill="none" stroke="var(--accent-lime)" stroke-width="3.5"/>
            <line x1="130" y1="43" x2="130" y2="84" stroke="var(--accent-lime)" stroke-width="4"/>
            <line x1="130" y1="84" x2="124" y2="130" stroke="#F5F7FA" stroke-width="4"/>
            <line x1="130" y1="84" x2="138" y2="130" stroke="#F5F7FA" stroke-width="4"/>
          `)
        }
      ]
    },

    floor_press: {
      id: 'floor_press',
      name: 'Жим гантелей или штанги лёжа на полу',
      gear: ['dumbbells_3_10', 'barbell'],
      fallback: 'pushups',
      genderFocus: 'male',
      muscles: ['Грудные мышцы', 'Трицепсы', 'Передние дельты'],
      youtubeUrl: youtubeSearchUrl('жим гантелей лежа на полу техника'),
      tips: 'Локти касаются пола под углом ~45° к корпусу, в верхней точке не ударяй снаряды друг о друга.',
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
          caption: '2. Выжим вверх: мощно выжимаем снаряд по дуге над центром груди.',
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

    dumbbell_flyes_floor: {
      id: 'dumbbell_flyes_floor',
      name: 'Разведение гантелей лёжа на полу',
      gear: ['dumbbells_3_10'],
      fallback: 'pushups',
      genderFocus: 'all',
      muscles: ['Большие грудные мышцы', 'Передние дельты'],
      youtubeUrl: youtubeSearchUrl('разведение гантелей лежа на полу техника'),
      tips: 'Держи локти слегка согнутыми под фиксированным углом, опускай руки до лёгкого касания плечами пола.',
      phases: [
        {
          caption: '1. Исходное положение: гантели сведены над грудью, ладони смотрят друг на друга.',
          svg: makeStickSvg(`
            <circle cx="62" cy="116" r="10" fill="none" stroke="#F5F7FA" stroke-width="3.5"/>
            <line x1="72" y1="120" x2="146" y2="120" stroke="#F5F7FA" stroke-width="4.5"/>
            <polyline points="146,120 174,94 196,128" fill="none" stroke="#F5F7FA" stroke-width="4"/>
            <line x1="92" y1="120" x2="92" y2="72" stroke="var(--accent-lime)" stroke-width="4"/>
            <rect x="83" y="64" width="18" height="8" rx="3" fill="var(--accent-coral)"/>
          `)
        },
        {
          caption: '2. Раскрытие по широкой дуге в стороны до касания локтями коврика.',
          svg: makeStickSvg(`
            <circle cx="62" cy="116" r="10" fill="none" stroke="#F5F7FA" stroke-width="3.5"/>
            <line x1="72" y1="120" x2="146" y2="120" stroke="#F5F7FA" stroke-width="4.5"/>
            <polyline points="146,120 174,94 196,128" fill="none" stroke="#F5F7FA" stroke-width="4"/>
            <polyline points="92,120 74,126 62,112" fill="none" stroke="var(--accent-lime)" stroke-width="3.5"/>
            <rect x="54" y="106" width="14" height="7" rx="2" fill="var(--accent-coral)"/>
          `)
        },
        {
          caption: '3. Сведение над грудью с акцентом на прожим грудных мышц.',
          svg: makeStickSvg(`
            <circle cx="62" cy="116" r="10" fill="none" stroke="var(--accent-lime)" stroke-width="3.5"/>
            <line x1="72" y1="120" x2="146" y2="120" stroke="#F5F7FA" stroke-width="4.5"/>
            <line x1="92" y1="120" x2="92" y2="70" stroke="var(--accent-lime)" stroke-width="4.5"/>
            <rect x="83" y="62" width="18" height="8" rx="3" fill="var(--accent-coral)"/>
          `)
        }
      ]
    },

    pushups: {
      id: 'pushups',
      name: 'Отжимания от пола с контролем корпуса',
      gear: ['bodyweight'],
      genderFocus: 'all',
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

    diamond_pushups: {
      id: 'diamond_pushups',
      name: 'Узкие (алмазные) отжимания на трицепс и грудь',
      gear: ['bodyweight'],
      genderFocus: 'male',
      muscles: ['Трицепсы', 'Внутренняя часть грудных', 'Передние дельты'],
      youtubeUrl: youtubeSearchUrl('алмазные отжимания техника трицепс'),
      tips: 'Поставь ладони близко под центром груди, локти прижимай ближе к корпусу при опускании.',
      phases: [
        {
          caption: '1. Исходное положение: упор лёжа, кисти сведены под центром груди.',
          svg: makeStickSvg(`
            <circle cx="186" cy="74" r="10" fill="none" stroke="#F5F7FA" stroke-width="3.5"/>
            <line x1="176" y1="80" x2="72" y2="124" stroke="#F5F7FA" stroke-width="4.5"/>
            <line x1="164" y1="86" x2="164" y2="129" stroke="var(--accent-coral)" stroke-width="4.5"/>
          `)
        },
        {
          caption: '2. Опускание груди к кистям с акцентом на разгибатели плеча (трицепсы).',
          svg: makeStickSvg(`
            <circle cx="188" cy="105" r="10" fill="none" stroke="#F5F7FA" stroke-width="3.5"/>
            <line x1="178" y1="109" x2="72" y2="126" stroke="#F5F7FA" stroke-width="4.5"/>
            <polyline points="164,111 150,118 164,129" fill="none" stroke="var(--accent-lime)" stroke-width="4"/>
          `)
        },
        {
          caption: '3. Мощный выжим вверх до полного выпрямления рук.',
          svg: makeStickSvg(`
            <circle cx="186" cy="72" r="10" fill="none" stroke="var(--accent-lime)" stroke-width="3.5"/>
            <line x1="176" y1="78" x2="72" y2="124" stroke="var(--accent-lime)" stroke-width="4.5"/>
            <line x1="164" y1="84" x2="164" y2="129" stroke="var(--accent-lime)" stroke-width="4.5"/>
          `)
        }
      ]
    },

    bent_over_row: {
      id: 'bent_over_row',
      name: 'Тяга гантелей или штанги в наклоне',
      gear: ['dumbbells_3_10', 'barbell'],
      fallback: 'band_row',
      genderFocus: 'all',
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
      fallback: 'superman_back',
      genderFocus: 'all',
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

    band_face_pull: {
      id: 'band_face_pull',
      name: 'Тяга резинки к лицу на задние дельты и королевскую осанку',
      gear: ['band'],
      fallback: 'superman_back',
      genderFocus: 'all',
      muscles: ['Задние дельтовидные мышцы', 'Ромбовидные', 'Трапеции (средняя часть)'],
      youtubeUrl: youtubeSearchUrl('тяга резинки к лицу задние дельты осанка техника'),
      tips: 'Разводи кисти в стороны на уровне лба, локти держи высоко, в конце движения своди лопатки.',
      phases: [
        {
          caption: '1. Исходное положение: руки вытянуты вперёд, резинка натянута на уровне плеч.',
          svg: makeStickSvg(`
            <circle cx="110" cy="36" r="11" fill="none" stroke="#F5F7FA" stroke-width="3.5"/>
            <line x1="110" y1="47" x2="110" y2="86" stroke="#F5F7FA" stroke-width="4"/>
            <line x1="110" y1="54" x2="156" y2="54" stroke="var(--accent-lime)" stroke-width="3.5"/>
            <line x1="156" y1="54" x2="206" y2="54" stroke="var(--accent-coral)" stroke-width="2.5" stroke-dasharray="4 3"/>
            <line x1="110" y1="86" x2="104" y2="130" stroke="#F5F7FA" stroke-width="4"/>
            <line x1="110" y1="86" x2="118" y2="130" stroke="#F5F7FA" stroke-width="4"/>
          `)
        },
        {
          caption: '2. Тяга к лицу с разведением локтей и кистей в стороны.',
          svg: makeStickSvg(`
            <circle cx="110" cy="36" r="11" fill="none" stroke="var(--accent-lime)" stroke-width="3.5"/>
            <line x1="110" y1="47" x2="110" y2="86" stroke="#F5F7FA" stroke-width="4"/>
            <polyline points="110,54 92,46 106,36" fill="none" stroke="var(--accent-lime)" stroke-width="4"/>
            <line x1="106" y1="36" x2="206" y2="54" stroke="var(--accent-coral)" stroke-width="2.5" stroke-dasharray="4 3"/>
            <line x1="110" y1="86" x2="104" y2="130" stroke="#F5F7FA" stroke-width="4"/>
            <line x1="110" y1="86" x2="118" y2="130" stroke="#F5F7FA" stroke-width="4"/>
          `)
        },
        {
          caption: '3. Фиксация свода лопаток на 1–2 секунды и плавный возврат.',
          svg: makeStickSvg(`
            <circle cx="110" cy="36" r="11" fill="none" stroke="var(--accent-lime)" stroke-width="3.5"/>
            <line x1="110" y1="47" x2="110" y2="86" stroke="var(--accent-lime)" stroke-width="4"/>
            <line x1="110" y1="54" x2="156" y2="54" stroke="var(--accent-lime)" stroke-width="3.5"/>
            <line x1="110" y1="86" x2="104" y2="130" stroke="#F5F7FA" stroke-width="4"/>
            <line x1="110" y1="86" x2="118" y2="130" stroke="#F5F7FA" stroke-width="4"/>
          `)
        }
      ]
    },

    superman_back: {
      id: 'superman_back',
      name: 'Лодочка (гиперэкстензия на полу со сведением лопаток)',
      gear: ['bodyweight'],
      genderFocus: 'all',
      muscles: ['Разгибатели спины', 'Ромбовидные', 'Ягодичные'],
      youtubeUrl: youtubeSearchUrl('упражнение лодочка для спины техника'),
      tips: 'Смотри в пол, чтобы не заламывать шею, поднимай грудь и бёдра плавно без рывков.',
      phases: [
        {
          caption: '1. Исходное положение: лёжа на животе, руки согнуты в форме буквы W или вытянуты.',
          svg: makeStickSvg(`
            <circle cx="186" cy="118" r="9" fill="none" stroke="#F5F7FA" stroke-width="3.5"/>
            <line x1="176" y1="122" x2="72" y2="124" stroke="#F5F7FA" stroke-width="4.5"/>
          `)
        },
        {
          caption: '2. Подъём груди и ног с активным сведением лопаток назад.',
          svg: makeStickSvg(`
            <circle cx="186" cy="100" r="9" fill="none" stroke="var(--accent-lime)" stroke-width="3.5"/>
            <path d="M 176 106 Q 130 126 70 104" fill="none" stroke="var(--accent-lime)" stroke-width="4.5" stroke-linecap="round"/>
            <polyline points="164,110 148,98 136,104" fill="none" stroke="var(--accent-coral)" stroke-width="3.5"/>
          `)
        },
        {
          caption: '3. Пауза 1–2 секунды в верхней точке и мягкое возвращение на коврик.',
          svg: makeStickSvg(`
            <circle cx="186" cy="118" r="9" fill="none" stroke="#F5F7FA" stroke-width="3.5"/>
            <line x1="176" y1="122" x2="72" y2="124" stroke="#F5F7FA" stroke-width="4.5"/>
          `)
        }
      ]
    },

    overhead_press: {
      id: 'overhead_press',
      name: 'Жим гантелей или штанги стоя над головой',
      gear: ['dumbbells_3_10', 'barbell'],
      fallback: 'pike_pushups',
      genderFocus: 'male',
      muscles: ['Передние и средние дельты', 'Трицепсы', 'Мышцы кора'],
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

    lateral_raises: {
      id: 'lateral_raises',
      name: 'Махи гантелями или резинкой в стороны (средние дельты)',
      gear: ['dumbbells_3_10', 'band'],
      fallback: 'pike_pushups',
      genderFocus: 'all',
      muscles: ['Средние дельтовидные мышцы', 'Трапециевидные'],
      youtubeUrl: youtubeSearchUrl('махи гантелями в стороны на плечи техника'),
      tips: 'Поднимай руки через стороны до уровня плеч, локти слегка согнуты и идут чуть выше кистей.',
      phases: [
        {
          caption: '1. Исходное положение: корпус слегка наклонён вперёд, руки с гантелями у бёдер.',
          svg: makeStickSvg(`
            <circle cx="130" cy="32" r="11" fill="none" stroke="#F5F7FA" stroke-width="3.5"/>
            <line x1="130" y1="43" x2="130" y2="85" stroke="#F5F7FA" stroke-width="4"/>
            <line x1="130" y1="52" x2="116" y2="84" stroke="#F5F7FA" stroke-width="3.5"/>
            <line x1="130" y1="52" x2="144" y2="84" stroke="#F5F7FA" stroke-width="3.5"/>
            <line x1="130" y1="85" x2="122" y2="130" stroke="#F5F7FA" stroke-width="4"/>
            <line x1="130" y1="85" x2="138" y2="130" stroke="#F5F7FA" stroke-width="4"/>
          `)
        },
        {
          caption: '2. Подъём в стороны до параллели с полом без раскачки корпусом.',
          svg: makeStickSvg(`
            <circle cx="130" cy="32" r="11" fill="none" stroke="#F5F7FA" stroke-width="3.5"/>
            <line x1="130" y1="43" x2="130" y2="85" stroke="#F5F7FA" stroke-width="4"/>
            <polyline points="130,52 106,48 84,52" fill="none" stroke="var(--accent-lime)" stroke-width="4" stroke-linecap="round"/>
            <polyline points="130,52 154,48 176,52" fill="none" stroke="var(--accent-lime)" stroke-width="4" stroke-linecap="round"/>
            <rect x="78" y="48" width="10" height="8" rx="2" fill="var(--accent-coral)"/>
            <rect x="172" y="48" width="10" height="8" rx="2" fill="var(--accent-coral)"/>
            <line x1="130" y1="85" x2="122" y2="130" stroke="#F5F7FA" stroke-width="4"/>
            <line x1="130" y1="85" x2="138" y2="130" stroke="#F5F7FA" stroke-width="4"/>
          `)
        },
        {
          caption: '3. Плавное опускание на 2–3 счёта с сохранением напряжения в плечах.',
          svg: makeStickSvg(`
            <circle cx="130" cy="32" r="11" fill="none" stroke="var(--accent-lime)" stroke-width="3.5"/>
            <line x1="130" y1="43" x2="130" y2="85" stroke="#F5F7FA" stroke-width="4"/>
            <line x1="130" y1="52" x2="108" y2="74" stroke="var(--accent-lime)" stroke-width="3.5"/>
            <line x1="130" y1="52" x2="152" y2="74" stroke="var(--accent-lime)" stroke-width="3.5"/>
            <line x1="130" y1="85" x2="122" y2="130" stroke="#F5F7FA" stroke-width="4"/>
            <line x1="130" y1="85" x2="138" y2="130" stroke="#F5F7FA" stroke-width="4"/>
          `)
        }
      ]
    },

    pike_pushups: {
      id: 'pike_pushups',
      name: 'Отжимания «Домиком» с акцентом на плечи',
      gear: ['bodyweight'],
      genderFocus: 'male',
      muscles: ['Передние и средние дельты', 'Трицепсы', 'Верх грудных'],
      youtubeUrl: youtubeSearchUrl('отжимания домиком на плечи техника'),
      tips: 'Подними таз высоко вверх углом, опускай макушку по диагонали вперёд перед линией ладоней.',
      phases: [
        {
          caption: '1. Исходное положение: упор на ладони и носки, таз поднят высоким углом.',
          svg: makeStickSvg(`
            <polyline points="82,129 124,62 172,129" fill="none" stroke="#F5F7FA" stroke-width="4.5" stroke-linecap="round"/>
            <circle cx="152" cy="96" r="9" fill="none" stroke="var(--accent-lime)" stroke-width="3.5"/>
          `)
        },
        {
          caption: '2. Опускание головы к полу между и чуть впереди ладоней.',
          svg: makeStickSvg(`
            <polyline points="82,129 122,68 156,106 172,129" fill="none" stroke="var(--accent-coral)" stroke-width="4.5" stroke-linecap="round"/>
            <circle cx="162" cy="116" r="9" fill="none" stroke="var(--accent-lime)" stroke-width="3.5"/>
          `)
        },
        {
          caption: '3. Мощный жим плечами обратно в верхнюю точку «домика».',
          svg: makeStickSvg(`
            <polyline points="82,129 124,62 172,129" fill="none" stroke="var(--accent-lime)" stroke-width="4.5" stroke-linecap="round"/>
            <circle cx="152" cy="96" r="9" fill="none" stroke="var(--accent-lime)" stroke-width="3.5"/>
          `)
        }
      ]
    },

    bicep_curls: {
      id: 'bicep_curls',
      name: 'Подъём гантелей, штанги или резинки на бицепс стоя',
      gear: ['dumbbells_3_10', 'barbell', 'band'],
      fallback: 'towel_isometric_curl',
      genderFocus: 'male',
      muscles: ['Бицепсы', 'Плечевая мышца (брахиалис)', 'Предплечья'],
      youtubeUrl: youtubeSearchUrl('подъем гантелей на бицепс стоя техника'),
      tips: 'Прижми локти к бокам корпуса и не раскачивай спину при подъёме снаряда.',
      phases: [
        {
          caption: '1. Исходное положение: руки опущены вдоль корпуса, ладони развёрнуты вперёд.',
          svg: makeStickSvg(`
            <circle cx="130" cy="32" r="11" fill="none" stroke="#F5F7FA" stroke-width="3.5"/>
            <line x1="130" y1="43" x2="130" y2="85" stroke="#F5F7FA" stroke-width="4"/>
            <line x1="130" y1="54" x2="130" y2="90" stroke="var(--accent-lime)" stroke-width="4"/>
            <rect x="122" y="88" width="16" height="8" rx="3" fill="var(--accent-coral)"/>
            <line x1="130" y1="85" x2="122" y2="130" stroke="#F5F7FA" stroke-width="4"/>
            <line x1="130" y1="85" x2="138" y2="130" stroke="#F5F7FA" stroke-width="4"/>
          `)
        },
        {
          caption: '2. Сгибание в локтях: поднимаем снаряд к плечам, локти неподвижны.',
          svg: makeStickSvg(`
            <circle cx="130" cy="32" r="11" fill="none" stroke="#F5F7FA" stroke-width="3.5"/>
            <line x1="130" y1="43" x2="130" y2="85" stroke="#F5F7FA" stroke-width="4"/>
            <polyline points="130,54 130,74 148,54" fill="none" stroke="var(--accent-lime)" stroke-width="4.5" stroke-linecap="round"/>
            <rect x="142" y="48" width="14" height="8" rx="3" fill="var(--accent-coral)"/>
            <line x1="130" y1="85" x2="122" y2="130" stroke="#F5F7FA" stroke-width="4"/>
            <line x1="130" y1="85" x2="138" y2="130" stroke="#F5F7FA" stroke-width="4"/>
          `)
        },
        {
          caption: '3. Пиковое прожимание бицепса наверху и медленный спуск вниз.',
          svg: makeStickSvg(`
            <circle cx="130" cy="32" r="11" fill="none" stroke="var(--accent-lime)" stroke-width="3.5"/>
            <line x1="130" y1="43" x2="130" y2="85" stroke="#F5F7FA" stroke-width="4"/>
            <polyline points="130,54 130,74 146,50" fill="none" stroke="var(--accent-lime)" stroke-width="4.5"/>
            <rect x="140" y="44" width="14" height="8" rx="3" fill="var(--accent-coral)"/>
            <line x1="130" y1="85" x2="122" y2="130" stroke="#F5F7FA" stroke-width="4"/>
            <line x1="130" y1="85" x2="138" y2="130" stroke="#F5F7FA" stroke-width="4"/>
          `)
        }
      ]
    },

    hammer_curls: {
      id: 'hammer_curls',
      name: '«Молотки» с гантелями на бицепс и предплечья',
      gear: ['dumbbells_3_10'],
      fallback: 'bicep_curls',
      genderFocus: 'male',
      muscles: ['Бицепсы', 'Брахиалис', 'Плечелучевая мышца предплечья'],
      youtubeUrl: youtubeSearchUrl('упражнение молотки с гантелями на бицепс техника'),
      tips: 'Держи гантели нейтральным хватом (ладони смотрят друг на друга) на протяжении всей амплитуды.',
      phases: [
        {
          caption: '1. Исходное положение: гантели удерживаются нейтральным хватом вдоль бёдер.',
          svg: makeStickSvg(`
            <circle cx="130" cy="32" r="11" fill="none" stroke="#F5F7FA" stroke-width="3.5"/>
            <line x1="130" y1="43" x2="130" y2="85" stroke="#F5F7FA" stroke-width="4"/>
            <line x1="130" y1="54" x2="130" y2="90" stroke="var(--accent-lime)" stroke-width="4"/>
            <rect x="126" y="84" width="8" height="16" rx="2" fill="var(--accent-coral)"/>
            <line x1="130" y1="85" x2="122" y2="130" stroke="#F5F7FA" stroke-width="4"/>
            <line x1="130" y1="85" x2="138" y2="130" stroke="#F5F7FA" stroke-width="4"/>
          `)
        },
        {
          caption: '2. Подъём предплечий вверх без разворота кисти.',
          svg: makeStickSvg(`
            <circle cx="130" cy="32" r="11" fill="none" stroke="#F5F7FA" stroke-width="3.5"/>
            <line x1="130" y1="43" x2="130" y2="85" stroke="#F5F7FA" stroke-width="4"/>
            <polyline points="130,54 130,74 150,56" fill="none" stroke="var(--accent-lime)" stroke-width="4.5"/>
            <rect x="146" y="46" width="8" height="16" rx="2" fill="var(--accent-coral)"/>
            <line x1="130" y1="85" x2="122" y2="130" stroke="#F5F7FA" stroke-width="4"/>
            <line x1="130" y1="85" x2="138" y2="130" stroke="#F5F7FA" stroke-width="4"/>
          `)
        },
        {
          caption: '3. Фиксация и контролируемый спуск вниз.',
          svg: makeStickSvg(`
            <circle cx="130" cy="32" r="11" fill="none" stroke="var(--accent-lime)" stroke-width="3.5"/>
            <line x1="130" y1="43" x2="130" y2="85" stroke="#F5F7FA" stroke-width="4"/>
            <polyline points="130,54 130,74 148,52" fill="none" stroke="var(--accent-lime)" stroke-width="4.5"/>
            <rect x="144" y="42" width="8" height="16" rx="2" fill="var(--accent-coral)"/>
            <line x1="130" y1="85" x2="122" y2="130" stroke="#F5F7FA" stroke-width="4"/>
            <line x1="130" y1="85" x2="138" y2="130" stroke="#F5F7FA" stroke-width="4"/>
          `)
        }
      ]
    },

    towel_isometric_curl: {
      id: 'towel_isometric_curl',
      name: 'Сгибания на бицепс с полотенцем / сопротивлением бедра',
      gear: ['bodyweight'],
      genderFocus: 'male',
      muscles: ['Бицепсы', 'Предплечья'],
      youtubeUrl: youtubeSearchUrl('как накачать бицепс дома без гантелей с полотенцем'),
      tips: 'Продень полотенце под бедро сидя, тяни его вверх силой бицепсов, дозируя сопротивление ногой.',
      phases: [
        {
          caption: '1. Исходное положение: сидя, полотенце заведено под бедро, локти у корпуса.',
          svg: makeStickSvg(`
            <circle cx="104" cy="48" r="10" fill="none" stroke="#F5F7FA" stroke-width="3.5"/>
            <line x1="104" y1="58" x2="104" y2="96" stroke="#F5F7FA" stroke-width="4"/>
            <polyline points="104,96 144,96 144,130" fill="none" stroke="#F5F7FA" stroke-width="4"/>
            <polyline points="104,68 118,84 134,84" fill="none" stroke="var(--accent-lime)" stroke-width="4"/>
            <line x1="134" y1="84" x2="134" y2="98" stroke="var(--accent-coral)" stroke-width="3" stroke-dasharray="3 2"/>
          `)
        },
        {
          caption: '2. Подъём с сопротивлением: бицепсы тянут вверх, нога создаёт плавную нагрузку.',
          svg: makeStickSvg(`
            <circle cx="104" cy="48" r="10" fill="none" stroke="var(--accent-lime)" stroke-width="3.5"/>
            <line x1="104" y1="58" x2="104" y2="96" stroke="#F5F7FA" stroke-width="4"/>
            <polyline points="104,96 142,84 144,130" fill="none" stroke="#F5F7FA" stroke-width="4"/>
            <polyline points="104,68 114,78 132,68" fill="none" stroke="var(--accent-lime)" stroke-width="4.5"/>
            <line x1="132" y1="68" x2="132" y2="86" stroke="var(--accent-coral)" stroke-width="3.5"/>
          `)
        },
        {
          caption: '3. Пиковое сокращение 2 секунды наверху и плавное опускание.',
          svg: makeStickSvg(`
            <circle cx="104" cy="48" r="10" fill="none" stroke="var(--accent-lime)" stroke-width="3.5"/>
            <line x1="104" y1="58" x2="104" y2="96" stroke="#F5F7FA" stroke-width="4"/>
            <polyline points="104,96 144,96 144,130" fill="none" stroke="#F5F7FA" stroke-width="4"/>
            <polyline points="104,68 118,84 134,84" fill="none" stroke="var(--accent-lime)" stroke-width="4"/>
          `)
        }
      ]
    },

    overhead_tricep_ext: {
      id: 'overhead_tricep_ext',
      name: 'Французский жим гантели или резинки из-за головы',
      gear: ['dumbbells_3_10', 'band'],
      fallback: 'chair_tricep_dips',
      genderFocus: 'all',
      muscles: ['Трицепсы (длинная головка)', 'Стабилизаторы плеча'],
      youtubeUrl: youtubeSearchUrl('французский жим гантели из за головы стоя техника'),
      tips: 'Держи локти направленными вверх и не разводи их широко в стороны.',
      phases: [
        {
          caption: '1. Исходное положение: гантель удерживается двумя руками над головой.',
          svg: makeStickSvg(`
            <circle cx="130" cy="36" r="11" fill="none" stroke="#F5F7FA" stroke-width="3.5"/>
            <line x1="130" y1="47" x2="130" y2="88" stroke="#F5F7FA" stroke-width="4"/>
            <line x1="130" y1="54" x2="130" y2="18" stroke="var(--accent-lime)" stroke-width="4"/>
            <rect x="121" y="12" width="18" height="8" rx="3" fill="var(--accent-coral)"/>
            <line x1="130" y1="88" x2="122" y2="130" stroke="#F5F7FA" stroke-width="4"/>
            <line x1="130" y1="88" x2="138" y2="130" stroke="#F5F7FA" stroke-width="4"/>
          `)
        },
        {
          caption: '2. Опускание за голову: сгибаем руки только в локтевых суставах.',
          svg: makeStickSvg(`
            <circle cx="130" cy="36" r="11" fill="none" stroke="#F5F7FA" stroke-width="3.5"/>
            <line x1="130" y1="47" x2="130" y2="88" stroke="#F5F7FA" stroke-width="4"/>
            <polyline points="130,54 126,24 114,42" fill="none" stroke="var(--accent-lime)" stroke-width="4"/>
            <rect x="106" y="40" width="14" height="8" rx="3" fill="var(--accent-coral)"/>
            <line x1="130" y1="88" x2="122" y2="130" stroke="#F5F7FA" stroke-width="4"/>
            <line x1="130" y1="88" x2="138" y2="130" stroke="#F5F7FA" stroke-width="4"/>
          `)
        },
        {
          caption: '3. Разгибание вверх: выжимаем гантель обратно до полного включения трицепсов.',
          svg: makeStickSvg(`
            <circle cx="130" cy="36" r="11" fill="none" stroke="var(--accent-lime)" stroke-width="3.5"/>
            <line x1="130" y1="47" x2="130" y2="88" stroke="#F5F7FA" stroke-width="4"/>
            <line x1="130" y1="54" x2="130" y2="16" stroke="var(--accent-lime)" stroke-width="4.5"/>
            <rect x="121" y="10" width="18" height="8" rx="3" fill="var(--accent-coral)"/>
            <line x1="130" y1="88" x2="122" y2="130" stroke="#F5F7FA" stroke-width="4"/>
            <line x1="130" y1="88" x2="138" y2="130" stroke="#F5F7FA" stroke-width="4"/>
          `)
        }
      ]
    },

    chair_tricep_dips: {
      id: 'chair_tricep_dips',
      name: 'Обратные отжимания от опоры на трицепс',
      gear: ['bodyweight'],
      genderFocus: 'all',
      muscles: ['Трицепсы', 'Передние дельты', 'Грудные мышцы'],
      youtubeUrl: youtubeSearchUrl('обратные отжимания на трицепс от стула техника'),
      tips: 'Опускай таз вертикально вдоль края опоры, локти направляй строго назад, не разводя в стороны.',
      phases: [
        {
          caption: '1. Исходное положение: упор ладонями на край стула или дивана сзади, руки прямые.',
          svg: makeStickSvg(`
            <rect x="64" y="88" width="34" height="42" rx="4" fill="none" stroke="#687385" stroke-width="2.5"/>
            <circle cx="114" cy="54" r="10" fill="none" stroke="#F5F7FA" stroke-width="3.5"/>
            <line x1="114" y1="64" x2="114" y2="96" stroke="#F5F7FA" stroke-width="4"/>
            <polyline points="114,96 154,96 172,130" fill="none" stroke="#F5F7FA" stroke-width="4"/>
            <polyline points="114,68 92,68 92,88" fill="none" stroke="var(--accent-lime)" stroke-width="4"/>
          `)
        },
        {
          caption: '2. Опускание: сгибаем локти назад до угла ~90°.',
          svg: makeStickSvg(`
            <rect x="64" y="88" width="34" height="42" rx="4" fill="none" stroke="#687385" stroke-width="2.5"/>
            <circle cx="118" cy="74" r="10" fill="none" stroke="#F5F7FA" stroke-width="3.5"/>
            <line x1="118" y1="84" x2="118" y2="114" stroke="#F5F7FA" stroke-width="4"/>
            <polyline points="118,114 156,110 172,130" fill="none" stroke="#F5F7FA" stroke-width="4"/>
            <polyline points="118,86 88,82 92,88" fill="none" stroke="var(--accent-coral)" stroke-width="4"/>
          `)
        },
        {
          caption: '3. Выжим вверх силой трицепсов в исходную позицию.',
          svg: makeStickSvg(`
            <rect x="64" y="88" width="34" height="42" rx="4" fill="none" stroke="#687385" stroke-width="2.5"/>
            <circle cx="114" cy="52" r="10" fill="none" stroke="var(--accent-lime)" stroke-width="3.5"/>
            <line x1="114" y1="62" x2="114" y2="96" stroke="var(--accent-lime)" stroke-width="4"/>
            <polyline points="114,96 154,96 172,130" fill="none" stroke="#F5F7FA" stroke-width="4"/>
            <polyline points="114,68 92,68 92,88" fill="none" stroke="var(--accent-lime)" stroke-width="4"/>
          `)
        }
      ]
    },

    trapezoid_shrugs: {
      id: 'trapezoid_shrugs',
      name: 'Шраги с гантелями или штангой (верх трапеций и шея)',
      gear: ['dumbbells_3_10', 'barbell'],
      fallback: 'neck_isometric_holds',
      genderFocus: 'male',
      muscles: ['Верхние трапециевидные мышцы', 'Мышцы-подниматели лопатки', 'Шейно-воротниковая зона'],
      youtubeUrl: youtubeSearchUrl('шраги с гантелями стоя трапеции шея техника'),
      tips: 'Поднимай плечи строго вертикально к ушам без вращения плечевыми суставами, фиксируй пик на 1–2 секунды.',
      phases: [
        {
          caption: '1. Исходное положение: руки со снарядом свободно опущены вдоль корпуса, плечи расслаблены.',
          svg: makeStickSvg(`
            <circle cx="130" cy="34" r="11" fill="none" stroke="#F5F7FA" stroke-width="3.5"/>
            <line x1="130" y1="45" x2="130" y2="86" stroke="#F5F7FA" stroke-width="4"/>
            <line x1="114" y1="54" x2="146" y2="54" stroke="#F5F7FA" stroke-width="3.5"/>
            <line x1="114" y1="54" x2="114" y2="92" stroke="var(--accent-lime)" stroke-width="3.5"/>
            <line x1="146" y1="54" x2="146" y2="92" stroke="var(--accent-lime)" stroke-width="3.5"/>
            <rect x="108" y="90" width="12" height="8" rx="2" fill="var(--accent-coral)"/>
            <rect x="140" y="90" width="12" height="8" rx="2" fill="var(--accent-coral)"/>
            <line x1="130" y1="86" x2="122" y2="130" stroke="#F5F7FA" stroke-width="4"/>
            <line x1="130" y1="86" x2="138" y2="130" stroke="#F5F7FA" stroke-width="4"/>
          `)
        },
        {
          caption: '2. Подъём плеч вверх к ушам: мощное сокращение трапеций и боковых мышц шеи.',
          svg: makeStickSvg(`
            <circle cx="130" cy="34" r="11" fill="none" stroke="var(--accent-lime)" stroke-width="3.5"/>
            <line x1="130" y1="45" x2="130" y2="86" stroke="#F5F7FA" stroke-width="4"/>
            <polyline points="114,44 130,50 146,44" fill="none" stroke="var(--accent-lime)" stroke-width="4"/>
            <line x1="114" y1="44" x2="114" y2="82" stroke="var(--accent-lime)" stroke-width="3.5"/>
            <line x1="146" y1="44" x2="146" y2="82" stroke="var(--accent-lime)" stroke-width="3.5"/>
            <rect x="108" y="80" width="12" height="8" rx="2" fill="var(--accent-coral)"/>
            <rect x="140" y="80" width="12" height="8" rx="2" fill="var(--accent-coral)"/>
            <line x1="130" y1="86" x2="122" y2="130" stroke="#F5F7FA" stroke-width="4"/>
            <line x1="130" y1="86" x2="138" y2="130" stroke="#F5F7FA" stroke-width="4"/>
          `)
        },
        {
          caption: '3. Пауза 1–2 секунды в верхней точке и медленное опускание плеч.',
          svg: makeStickSvg(`
            <circle cx="130" cy="34" r="11" fill="none" stroke="var(--accent-lime)" stroke-width="3.5"/>
            <line x1="130" y1="45" x2="130" y2="86" stroke="var(--accent-lime)" stroke-width="4"/>
            <line x1="114" y1="54" x2="146" y2="54" stroke="#F5F7FA" stroke-width="3.5"/>
            <line x1="130" y1="86" x2="122" y2="130" stroke="#F5F7FA" stroke-width="4"/>
            <line x1="130" y1="86" x2="138" y2="130" stroke="#F5F7FA" stroke-width="4"/>
          `)
        }
      ]
    },

    neck_isometric_holds: {
      id: 'neck_isometric_holds',
      name: 'Изометрическая тренировка мышц шеи (4 направления)',
      gear: ['bodyweight'],
      genderFocus: 'male',
      muscles: ['Грудино-ключично-сосцевидные', 'Глубокие сгибатели и разгибатели шеи', 'Трапеции'],
      youtubeUrl: youtubeSearchUrl('укрепление мышц шеи изометрические упражнения техника'),
      tips: 'Дави головой в ладонь (лоб, затылок, правый и левый висок) по 4–5 секунд на каждое направление без рывков и боли.',
      phases: [
        {
          caption: '1. Сопротивление спереди: упри ладони в лоб и создай плавное встречное давление.',
          svg: makeStickSvg(`
            <circle cx="130" cy="36" r="12" fill="none" stroke="var(--accent-lime)" stroke-width="3.5"/>
            <line x1="130" y1="48" x2="130" y2="92" stroke="#F5F7FA" stroke-width="4.5"/>
            <polyline points="130,58 152,52 144,34" fill="none" stroke="var(--accent-coral)" stroke-width="4" stroke-linecap="round"/>
            <line x1="130" y1="92" x2="120" y2="130" stroke="#F5F7FA" stroke-width="4"/>
            <line x1="130" y1="92" x2="140" y2="130" stroke="#F5F7FA" stroke-width="4"/>
          `)
        },
        {
          caption: '2. Сопротивление сзади: ладони на затылке, плавно давим головой назад.',
          svg: makeStickSvg(`
            <circle cx="130" cy="36" r="12" fill="none" stroke="var(--accent-lime)" stroke-width="3.5"/>
            <line x1="130" y1="48" x2="130" y2="92" stroke="#F5F7FA" stroke-width="4.5"/>
            <polyline points="130,58 108,50 116,34" fill="none" stroke="var(--accent-coral)" stroke-width="4" stroke-linecap="round"/>
            <line x1="130" y1="92" x2="120" y2="130" stroke="#F5F7FA" stroke-width="4"/>
            <line x1="130" y1="92" x2="140" y2="130" stroke="#F5F7FA" stroke-width="4"/>
          `)
        },
        {
          caption: '3. Боковое сопротивление: поочерёдно давим виском в правую и левую ладонь.',
          svg: makeStickSvg(`
            <circle cx="130" cy="36" r="12" fill="none" stroke="var(--accent-lime)" stroke-width="3.5"/>
            <line x1="130" y1="48" x2="130" y2="92" stroke="var(--accent-lime)" stroke-width="4.5"/>
            <polyline points="130,58 154,56 144,36" fill="none" stroke="var(--accent-coral)" stroke-width="4"/>
            <polyline points="130,58 106,56 116,36" fill="none" stroke="var(--accent-coral)" stroke-width="4"/>
            <line x1="130" y1="92" x2="120" y2="130" stroke="#F5F7FA" stroke-width="4"/>
            <line x1="130" y1="92" x2="140" y2="130" stroke="#F5F7FA" stroke-width="4"/>
          `)
        }
      ]
    },

    neck_flexion_extension_lying: {
      id: 'neck_flexion_extension_lying',
      name: 'Динамические кивки и подъёмы головы лёжа (шея)',
      gear: ['bodyweight'],
      genderFocus: 'male',
      muscles: ['Передняя группа мышц шеи', 'Глубокие сгибатели шеи'],
      youtubeUrl: youtubeSearchUrl('упражнения на шею лежа сгибания головы техника'),
      tips: 'Выполняй в медленном темпе 2 секунды вверх — 2 секунды вниз, подбородок тянется к груди без резких забросов.',
      phases: [
        {
          caption: '1. Исходное положение: лёжа на спине, затылок слегка приподнят над ковриком.',
          svg: makeStickSvg(`
            <circle cx="66" cy="112" r="10" fill="none" stroke="#F5F7FA" stroke-width="3.5"/>
            <line x1="76" y1="120" x2="146" y2="120" stroke="#F5F7FA" stroke-width="4.5"/>
            <polyline points="146,120 172,94 192,128" fill="none" stroke="#F5F7FA" stroke-width="4"/>
          `)
        },
        {
          caption: '2. Плавный кивок: приводим подбородок к груди, напрягая переднюю поверхность шеи.',
          svg: makeStickSvg(`
            <circle cx="74" cy="100" r="10" fill="none" stroke="var(--accent-lime)" stroke-width="3.5"/>
            <line x1="80" y1="114" x2="146" y2="120" stroke="#F5F7FA" stroke-width="4.5"/>
            <polyline points="146,120 172,94 192,128" fill="none" stroke="#F5F7FA" stroke-width="4"/>
            <path d="M 62 96 Q 68 88 78 92" fill="none" stroke="var(--accent-coral)" stroke-width="2.5"/>
          `)
        },
        {
          caption: '3. Контролируемый возврат в нейтральное положение без удара затылком о пол.',
          svg: makeStickSvg(`
            <circle cx="66" cy="112" r="10" fill="none" stroke="var(--accent-lime)" stroke-width="3.5"/>
            <line x1="76" y1="120" x2="146" y2="120" stroke="#F5F7FA" stroke-width="4.5"/>
            <polyline points="146,120 172,94 192,128" fill="none" stroke="#F5F7FA" stroke-width="4"/>
          `)
        }
      ]
    },

    plank_ankle_taps: {
      id: 'plank_ankle_taps',
      name: 'Планка с касанием стоп / корпуса',
      gear: ['bodyweight'],
      genderFocus: 'all',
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
    },

    bicycle_crunches: {
      id: 'bicycle_crunches',
      name: 'Скручивания «Велосипед» на пресс и косые мышцы',
      gear: ['bodyweight'],
      genderFocus: 'all',
      muscles: ['Прямая мышца живота', 'Косые мышцы пресса'],
      youtubeUrl: youtubeSearchUrl('упражнение велосипед на пресс техника'),
      tips: 'Поясница прижата к полу, тянись противоположным плечом к колену, а не шеей.',
      phases: [
        {
          caption: '1. Исходное положение: лёжа на спине, поясница прижата, ноги согнуты на весу.',
          svg: makeStickSvg(`
            <circle cx="72" cy="108" r="10" fill="none" stroke="#F5F7FA" stroke-width="3.5"/>
            <line x1="82" y1="116" x2="138" y2="120" stroke="#F5F7FA" stroke-width="4.5"/>
            <polyline points="138,120 156,92 184,96" fill="none" stroke="#F5F7FA" stroke-width="4"/>
          `)
        },
        {
          caption: '2. Скручивание: левый локоть тянется к правому колену, левая нога выпрямлена.',
          svg: makeStickSvg(`
            <circle cx="84" cy="96" r="10" fill="none" stroke="var(--accent-lime)" stroke-width="3.5"/>
            <line x1="92" y1="106" x2="138" y2="120" stroke="#F5F7FA" stroke-width="4.5"/>
            <polyline points="138,120 124,90 148,92" fill="none" stroke="var(--accent-lime)" stroke-width="4"/>
            <line x1="138" y1="120" x2="196" y2="112" stroke="var(--accent-coral)" stroke-width="4"/>
          `)
        },
        {
          caption: '3. Смена стороны в ровном подконтрольном ритме без рывков.',
          svg: makeStickSvg(`
            <circle cx="84" cy="96" r="10" fill="none" stroke="var(--accent-lime)" stroke-width="3.5"/>
            <line x1="92" y1="106" x2="138" y2="120" stroke="#F5F7FA" stroke-width="4.5"/>
            <line x1="138" y1="120" x2="194" y2="108" stroke="#F5F7FA" stroke-width="4"/>
          `)
        }
      ]
    },

    jump_rope_intervals: {
      id: 'jump_rope_intervals',
      name: 'Прыжки на скакалке в интервальном темпе',
      gear: ['jump_rope'],
      fallback: 'jumping_jacks',
      genderFocus: 'all',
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
      genderFocus: 'all',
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
    }
  };

  const PROGRAM_SPLITS = {
    male: {
      comeback: {
        1: [
          { focus: 'Руки, плечи и грудь', ids: ['pushups', 'lateral_raises', 'chair_tricep_dips', 'bicep_curls', 'plank_ankle_taps'] },
          { focus: 'Спина, шея, бицепс и кор', ids: ['band_row', 'trapezoid_shrugs', 'neck_isometric_holds', 'superman_back', 'bicycle_crunches'] },
          { focus: 'Плечи, трицепс и базовые ноги', ids: ['pike_pushups', 'overhead_tricep_ext', 'neck_flexion_extension_lying', 'bodyweight_squat', 'plank_ankle_taps'] }
        ],
        2: [
          { focus: 'Грудь, дельты и бицепс', ids: ['floor_press', 'overhead_press', 'hammer_curls', 'chair_tricep_dips', 'plank_ankle_taps'] },
          { focus: 'Широкая спина, трапеции и шея', ids: ['bent_over_row', 'trapezoid_shrugs', 'band_face_pull', 'neck_isometric_holds', 'bicycle_crunches'] },
          { focus: 'Руки, плечи и функциональный низ', ids: ['diamond_pushups', 'lateral_raises', 'bicep_curls', 'goblet_squat', 'plank_ankle_taps'] }
        ],
        3: [
          { focus: 'Силовой верх: грудь, плечи и руки', ids: ['floor_press', 'pike_pushups', 'overhead_tricep_ext', 'hammer_curls', 'bicycle_crunches'] },
          { focus: 'Тяги, бицепс, трапеции и шея', ids: ['bent_over_row', 'bicep_curls', 'trapezoid_shrugs', 'neck_isometric_holds', 'superman_back'] },
          { focus: 'Дельты, шея, спина и ноги', ids: ['overhead_press', 'band_face_pull', 'neck_flexion_extension_lying', 'lunges_dumbbells', 'plank_ankle_taps'] }
        ]
      },
      weight_loss: {
        1: [
          { focus: 'Руки, плечи, грудь и жиросжигание', ids: ['pushups', 'lateral_raises', 'chair_tricep_dips', 'bicep_curls', 'jumping_jacks', 'plank_ankle_taps'] },
          { focus: 'Спина, шея, бицепс и пресс', ids: ['bent_over_row', 'trapezoid_shrugs', 'neck_isometric_holds', 'jump_rope_intervals', 'superman_back', 'bicycle_crunches'] },
          { focus: 'Плечи, руки, шея и ноги', ids: ['pike_pushups', 'overhead_tricep_ext', 'neck_flexion_extension_lying', 'goblet_squat', 'jumping_jacks', 'plank_ankle_taps'] }
        ],
        2: [
          { focus: 'Взрывной верх: грудь, дельты, руки', ids: ['floor_press', 'pike_pushups', 'hammer_curls', 'overhead_tricep_ext', 'jump_rope_intervals', 'bicycle_crunches'] },
          { focus: 'Спина, задние дельты, трапеции и шея', ids: ['bent_over_row', 'band_face_pull', 'trapezoid_shrugs', 'neck_isometric_holds', 'jumping_jacks', 'plank_ankle_taps'] },
          { focus: 'Руки, плечи и метаболический низ', ids: ['diamond_pushups', 'lateral_raises', 'bicep_curls', 'lunges_dumbbells', 'jump_rope_intervals', 'bicycle_crunches'] }
        ],
        3: [
          { focus: 'Плотность: грудь, плечи, трицепс', ids: ['diamond_pushups', 'overhead_press', 'lateral_raises', 'chair_tricep_dips', 'jump_rope_intervals', 'plank_ankle_taps'] },
          { focus: 'Тяга, бицепс, предплечья и шея', ids: ['bent_over_row', 'bicep_curls', 'hammer_curls', 'neck_isometric_holds', 'jumping_jacks', 'bicycle_crunches'] },
          { focus: 'Атлетизм: плечи, трапеции, шея и ноги', ids: ['pike_pushups', 'trapezoid_shrugs', 'neck_flexion_extension_lying', 'goblet_squat', 'jump_rope_intervals', 'plank_ankle_taps'] }
        ]
      },
      toning: {
        1: [
          { focus: 'Грудь, плечи, бицепс и трицепс', ids: ['floor_press', 'lateral_raises', 'bicep_curls', 'chair_tricep_dips', 'plank_ankle_taps'] },
          { focus: 'Спина, трапеции, шея и пресс', ids: ['bent_over_row', 'trapezoid_shrugs', 'neck_isometric_holds', 'superman_back', 'bicycle_crunches'] },
          { focus: 'Плечи, руки, шея и база ног', ids: ['overhead_press', 'overhead_tricep_ext', 'neck_flexion_extension_lying', 'goblet_squat', 'plank_ankle_taps'] }
        ],
        2: [
          { focus: 'Рельеф груди, дельт и рук', ids: ['dumbbell_flyes_floor', 'overhead_press', 'hammer_curls', 'diamond_pushups', 'bicycle_crunches'] },
          { focus: 'Ширина спины, задние дельты и шея', ids: ['bent_over_row', 'band_face_pull', 'trapezoid_shrugs', 'neck_isometric_holds', 'plank_ankle_taps'] },
          { focus: 'Бицепс, трицепс, плечи и ноги', ids: ['bicep_curls', 'overhead_tricep_ext', 'lateral_raises', 'lunges_dumbbells', 'bicycle_crunches'] }
        ],
        3: [
          { focus: 'Акцент на плечи, грудь и трицепс', ids: ['floor_press', 'pike_pushups', 'lateral_raises', 'overhead_tricep_ext', 'plank_ankle_taps'] },
          { focus: 'Акцент на бицепс, спину, трапеции и шею', ids: ['bent_over_row', 'bicep_curls', 'hammer_curls', 'trapezoid_shrugs', 'neck_isometric_holds'] },
          { focus: 'Комплекс: дельты, шея, спина и ноги', ids: ['overhead_press', 'band_face_pull', 'neck_flexion_extension_lying', 'romanian_deadlift', 'bicycle_crunches'] }
        ]
      },
      strength: {
        1: [
          { focus: 'Силовой верх: грудь, плечи и трицепс', ids: ['floor_press', 'overhead_press', 'diamond_pushups', 'overhead_tricep_ext', 'plank_ankle_taps'] },
          { focus: 'Силовая спина, бицепс, трапеции и шея', ids: ['bent_over_row', 'bicep_curls', 'hammer_curls', 'trapezoid_shrugs', 'neck_isometric_holds'] },
          { focus: 'Плечи, руки, шея и силовые ноги', ids: ['pike_pushups', 'chair_tricep_dips', 'neck_flexion_extension_lying', 'goblet_squat', 'romanian_deadlift'] }
        ],
        2: [
          { focus: 'Жим, разводка, дельты и трицепс', ids: ['floor_press', 'dumbbell_flyes_floor', 'overhead_press', 'overhead_tricep_ext', 'plank_ankle_taps'] },
          { focus: 'Тяга в наклоне, бицепс и шея', ids: ['bent_over_row', 'band_face_pull', 'bicep_curls', 'neck_isometric_holds', 'superman_back'] },
          { focus: 'Сила рук, трапеций, шеи и ног', ids: ['hammer_curls', 'trapezoid_shrugs', 'neck_flexion_extension_lying', 'romanian_deadlift', 'goblet_squat'] }
        ],
        3: [
          { focus: 'Пиковая мощь плеч, груди и трицепса', ids: ['floor_press', 'overhead_press', 'lateral_raises', 'diamond_pushups', 'overhead_tricep_ext'] },
          { focus: 'Мощная спина, бицепс, предплечья и шея', ids: ['bent_over_row', 'hammer_curls', 'bicep_curls', 'trapezoid_shrugs', 'neck_isometric_holds'] },
          { focus: 'Атлетичный комплекс: дельты, шея и ноги', ids: ['pike_pushups', 'band_face_pull', 'neck_flexion_extension_lying', 'goblet_squat', 'lunges_dumbbells'] }
        ]
      }
    },

    female: {
      comeback: {
        1: [
          { focus: 'Ягодицы и мягкий тонус ног', ids: ['glute_bridge', 'sumo_squat_glutes', 'side_leg_raises_band', 'plank_ankle_taps'] },
          { focus: 'Красивая спина, осанка и грация рук', ids: ['band_face_pull', 'superman_back', 'chair_tricep_dips', 'bicycle_crunches'] },
          { focus: 'Ягодицы, бёдра и лёгкое кардио', ids: ['donkey_kicks_ankle', 'glute_bridge', 'reverse_lunges_bw', 'jumping_jacks'] }
        ],
        2: [
          { focus: 'Ягодичный акцент и внутренняя часть бедра', ids: ['weighted_glute_bridge', 'sumo_squat_glutes', 'donkey_kicks_ankle', 'plank_ankle_taps'] },
          { focus: 'Осанка, спина, плечи и талия', ids: ['band_row', 'band_face_pull', 'lateral_raises', 'bicycle_crunches'] },
          { focus: 'Задняя поверхность бедра, ягодицы и кор', ids: ['romanian_deadlift', 'side_leg_raises_band', 'glute_bridge', 'superman_back'] }
        ],
        3: [
          { focus: 'Тонус ног, ягодиц и бёдер', ids: ['goblet_squat', 'weighted_glute_bridge', 'side_leg_raises_band', 'plank_ankle_taps'] },
          { focus: 'Королевская осанка и рельеф рук', ids: ['band_row', 'dumbbell_flyes_floor', 'overhead_tricep_ext', 'superman_back'] },
          { focus: 'Комплекс: ягодицы и плавное кардио', ids: ['romanian_deadlift', 'donkey_kicks_ankle', 'sumo_squat_glutes', 'jumping_jacks'] }
        ]
      },
      weight_loss: {
        1: [
          { focus: 'Ягодицы, бёдра и жиросжигание', ids: ['sumo_squat_glutes', 'glute_bridge', 'donkey_kicks_ankle', 'jumping_jacks', 'plank_ankle_taps', 'bicycle_crunches'] },
          { focus: 'Спина, осанка, талия и кардио', ids: ['band_row', 'band_face_pull', 'chair_tricep_dips', 'jump_rope_intervals', 'superman_back', 'bicycle_crunches'] },
          { focus: 'Стройные ноги, ягодицы и плотный ритм', ids: ['reverse_lunges_bw', 'side_leg_raises_band', 'glute_bridge', 'jumping_jacks', 'plank_ankle_taps', 'bodyweight_squat'] }
        ],
        2: [
          { focus: 'Интенсив: ягодицы и ноги', ids: ['goblet_squat', 'weighted_glute_bridge', 'lunges_dumbbells', 'jump_rope_intervals', 'bicycle_crunches', 'plank_ankle_taps'] },
          { focus: 'Грациозная спина, руки и кардио', ids: ['bent_over_row', 'band_face_pull', 'overhead_tricep_ext', 'jumping_jacks', 'pushups', 'bicycle_crunches'] },
          { focus: 'Задняя цепь, ягодицы и темп', ids: ['romanian_deadlift', 'donkey_kicks_ankle', 'side_leg_raises_band', 'jump_rope_intervals', 'plank_ankle_taps', 'superman_back'] }
        ],
        3: [
          { focus: 'Скульптурные ягодицы и кардио', ids: ['sumo_squat_glutes', 'romanian_deadlift', 'weighted_glute_bridge', 'jump_rope_intervals', 'plank_ankle_taps', 'bicycle_crunches'] },
          { focus: 'Осанка, рельеф рук и тонкая талия', ids: ['bent_over_row', 'dumbbell_flyes_floor', 'chair_tricep_dips', 'lateral_raises', 'jumping_jacks', 'bicycle_crunches'] },
          { focus: 'Ягодичный круг и выносливость', ids: ['lunges_dumbbells', 'donkey_kicks_ankle', 'side_leg_raises_band', 'jump_rope_intervals', 'glute_bridge', 'plank_ankle_taps'] }
        ]
      },
      toning: {
        1: [
          { focus: 'Ягодицы и стройные бёдра', ids: ['sumo_squat_glutes', 'glute_bridge', 'side_leg_raises_band', 'donkey_kicks_ankle', 'plank_ankle_taps'] },
          { focus: 'Красивая спина, осанка и руки', ids: ['band_row', 'band_face_pull', 'chair_tricep_dips', 'superman_back', 'bicycle_crunches'] },
          { focus: 'Задняя поверхность бедра и ягодицы', ids: ['romanian_deadlift', 'reverse_lunges_bw', 'glute_bridge', 'jumping_jacks', 'plank_ankle_taps'] }
        ],
        2: [
          { focus: 'Глубокая проработка ягодиц', ids: ['weighted_glute_bridge', 'lunges_dumbbells', 'donkey_kicks_ankle', 'side_leg_raises_band', 'bicycle_crunches'] },
          { focus: 'Осанка, спина, грудь и руки', ids: ['bent_over_row', 'band_face_pull', 'dumbbell_flyes_floor', 'overhead_tricep_ext', 'plank_ankle_taps'] },
          { focus: 'Ноги, ягодичный мост и талия', ids: ['goblet_squat', 'romanian_deadlift', 'glute_bridge', 'jump_rope_intervals', 'bicycle_crunches'] }
        ],
        3: [
          { focus: 'Силуэт: ягодицы и ноги', ids: ['sumo_squat_glutes', 'weighted_glute_bridge', 'lunges_dumbbells', 'donkey_kicks_ankle', 'plank_ankle_taps'] },
          { focus: 'Тонус верха: спина, осанка и трицепс', ids: ['bent_over_row', 'band_face_pull', 'overhead_tricep_ext', 'lateral_raises', 'superman_back'] },
          { focus: 'Баланс: задняя цепь, ягодицы и пресс', ids: ['romanian_deadlift', 'side_leg_raises_band', 'glute_bridge', 'jumping_jacks', 'bicycle_crunches'] }
        ]
      },
      strength: {
        1: [
          { focus: 'Сильные ягодицы и ноги', ids: ['goblet_squat', 'weighted_glute_bridge', 'romanian_deadlift', 'donkey_kicks_ankle', 'plank_ankle_taps'] },
          { focus: 'Сила спины, осанка и подтянутые руки', ids: ['bent_over_row', 'band_face_pull', 'overhead_tricep_ext', 'superman_back', 'bicycle_crunches'] },
          { focus: 'Ягодицы, присед «Сумо» и кор', ids: ['sumo_squat_glutes', 'romanian_deadlift', 'side_leg_raises_band', 'lunges_dumbbells', 'plank_ankle_taps'] }
        ],
        2: [
          { focus: 'База: приседания, выпады и ягодичный мост', ids: ['goblet_squat', 'lunges_dumbbells', 'weighted_glute_bridge', 'side_leg_raises_band', 'bicycle_crunches'] },
          { focus: 'Верх тела: тяга, осанка и грудь', ids: ['bent_over_row', 'dumbbell_flyes_floor', 'chair_tricep_dips', 'superman_back', 'plank_ankle_taps'] },
          { focus: 'Задняя поверхность бедра и ягодицы', ids: ['romanian_deadlift', 'weighted_glute_bridge', 'donkey_kicks_ankle', 'sumo_squat_glutes', 'bicycle_crunches'] }
        ],
        3: [
          { focus: 'Пиковый тонус ног и ягодиц', ids: ['goblet_squat', 'romanian_deadlift', 'weighted_glute_bridge', 'lunges_dumbbells', 'plank_ankle_taps'] },
          { focus: 'Сильная спина, осанка и руки', ids: ['bent_over_row', 'band_face_pull', 'lateral_raises', 'overhead_tricep_ext', 'superman_back'] },
          { focus: 'Комплексная проработка ягодиц и кора', ids: ['weighted_glute_bridge', 'donkey_kicks_ankle', 'side_leg_raises_band', 'sumo_squat_glutes', 'bicycle_crunches'] }
        ]
      }
    }
  };

  const WARMUP_STEPS = [
    {
      id: 'warmup_neck_shoulders',
      name: 'Суставная разминка шеи и плеч',
      durationSec: 45,
      gear: ['bodyweight'],
      muscles: ['Шейный отдел', 'Плечевой пояс'],
      youtubeUrl: youtubeSearchUrl('разминка шеи и плеч перед тренировкой'),
      tips: 'Плавные круговые движения без рывков и боли.',
      phases: EXERCISES.neck_isometric_holds.phases
    },
    {
      id: 'warmup_hips_thoracic',
      name: 'Раскрытие тазобедренных и грудного отдела',
      durationSec: 45,
      gear: ['bodyweight'],
      muscles: ['Тазобедренные суставы', 'Спина'],
      youtubeUrl: youtubeSearchUrl('динамическая разминка тазобедренных суставов'),
      tips: 'Дыши ровно и расширяй амплитуду постепенно.',
      phases: EXERCISES.bodyweight_squat.phases
    },
    {
      id: 'warmup_cardio_pulse',
      name: 'Лёгкий разгон пульса на месте',
      durationSec: 45,
      gear: ['bodyweight'],
      muscles: ['Ноги', 'Сердечно-сосудистая система'],
      youtubeUrl: youtubeSearchUrl('разминка перед тренировкой на месте'),
      tips: 'Подготовь мышцы и связки к основной работе.',
      phases: EXERCISES.jumping_jacks.phases
    }
  ];

  function resolveExercise(exId, inventorySet, seenIds) {
    let current = EXERCISES[exId] || EXERCISES.bodyweight_squat;
    for (let depth = 0; depth < 4; depth++) {
      const requiredGear = current.gear || ['bodyweight'];
      const hasGear =
        requiredGear.includes('bodyweight') ||
        requiredGear.some((g) => inventorySet.has(g));

      if (hasGear && (!seenIds || !seenIds.has(current.id))) {
        return current;
      }
      if (current.fallback && EXERCISES[current.fallback]) {
        current = EXERCISES[current.fallback];
      } else {
        break;
      }
    }
    return current;
  }

  function getExerciseGearText(exercise, inventory = []) {
    if (!exercise) return GEAR_LABELS.bodyweight;
    const gear = exercise.gear || ['bodyweight'];
    if (gear.length === 1 && gear[0] === 'bodyweight') {
      return GEAR_LABELS.bodyweight;
    }
    const invSet = new Set(Array.isArray(inventory) ? inventory : []);
    const matched = gear.filter((g) => invSet.has(g));
    const listToShow = matched.length > 0 ? matched : gear.filter((g) => g !== 'bodyweight');
    if (listToShow.length === 0) return GEAR_LABELS.bodyweight;
    return listToShow.map((g) => GEAR_LABELS[g] || g).join(' или ');
  }

  function buildWorkoutForGoal({
    goalId = 'toning',
    stage = 1,
    level = 'experienced',
    dayIndex = 0,
    inventory = [],
    gender = 'male'
  }) {
    const goal = GOALS[goalId] || GOALS.toning;
    const lvlCfg = LEVEL_CONFIGS[level] || LEVEL_CONFIGS.experienced;
    const invSet = new Set(Array.isArray(inventory) ? inventory : []);
    const normalizedGender = gender === 'female' ? 'female' : 'male';
    const normalizedStage = [1, 2, 3].includes(Number(stage)) ? Number(stage) : 1;
    const normalizedDay = ((Number(dayIndex) || 0) % 3 + 3) % 3;

    const genderMatrix = PROGRAM_SPLITS[normalizedGender] || PROGRAM_SPLITS.male;
    const goalMatrix = genderMatrix[goal.id] || genderMatrix.toning;
    const stageDays = goalMatrix[normalizedStage] || goalMatrix[1];
    const dayPlan = stageDays[normalizedDay] || stageDays[0];

    const fallbackPool = normalizedGender === 'male'
      ? ['pushups', 'diamond_pushups', 'pike_pushups', 'towel_isometric_curl', 'chair_tricep_dips', 'neck_isometric_holds', 'neck_flexion_extension_lying', 'superman_back', 'bodyweight_squat', 'plank_ankle_taps']
      : ['glute_bridge', 'sumo_squat_glutes', 'reverse_lunges_bw', 'superman_back', 'chair_tricep_dips', 'pushups', 'plank_ankle_taps', 'bicycle_crunches', 'jumping_jacks'];

    const candidateIds = [...dayPlan.ids, ...fallbackPool];
    const picked = [];
    const seen = new Set();

    for (const id of candidateIds) {
      const resolved = resolveExercise(id, invSet, seen);
      if (!seen.has(resolved.id)) {
        seen.add(resolved.id);
        picked.push(resolved);
      }
      if (picked.length >= goal.exerciseCount) break;
    }

    const setsPerExercise = Math.max(2, lvlCfg.sets + (goal.setsDelta || 0) + (normalizedStage >= 3 ? 1 : 0));
    const estDurationMin = Math.max(
      12,
      Math.round(picked.length * lvlCfg.minPerEx * (0.9 + normalizedStage * 0.08))
    );
    const genderKcalMult = normalizedGender === 'female' ? 0.72 : 1.0;
    const estKcal = Math.max(
      55,
      Math.round(
        picked.length *
          lvlCfg.kcalPerEx *
          (goal.kcalMult || 1) *
          (0.92 + normalizedStage * 0.07) *
          genderKcalMult
      )
    );

    const musclesSet = new Set();
    const gearSet = new Set();
    picked.forEach((ex) => {
      (ex.muscles || []).forEach((m) => musclesSet.add(m));
      const gText = getExerciseGearText(ex, inventory);
      if (gText !== GEAR_LABELS.bodyweight) {
        gearSet.add(gText);
      }
    });

    if (gearSet.size === 0) {
      gearSet.add(GEAR_LABELS.bodyweight);
    }

    const dayNumber = normalizedDay + 1;

    return {
      goal,
      lvlCfg,
      stage: normalizedStage,
      dayIndex: normalizedDay,
      dayNumber,
      dayFocus: dayPlan.focus,
      title: `День ${dayNumber} · ${dayPlan.focus}`,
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
      if (level === 'beginner') return 'Нагрузка: свой вес · плавный темп, без отказа';
      if (level === 'expert') return 'Нагрузка: свой вес · пауза в пике 2 сек';
      return 'Нагрузка: свой вес · ровный темп и контроль амплитуды';
    }

    if (gear.includes('barbell') && invSet.has('barbell')) {
      if (level === 'beginner') return 'Вес: пустой гриф (20 кг) или лёгкий снаряд для техники';
      if (level === 'expert') return 'Вес: рабочий вес 65–80% от максимума (в запас 1–2 повт.)';
      return 'Вес: средний рабочий вес — в запас 2 повторения';
    }

    if (gear.includes('dumbbells_3_10') && invSet.has('dumbbells_3_10')) {
      if (level === 'beginner') return 'Вес: гантели 3–5 кг на чистую технику';
      if (level === 'expert') return 'Вес: гантели 8–10+ кг с жёстким корпусом';
      return 'Вес: гантели 5–8 кг (последние повторения с усилием)';
    }

    if (gear.includes('band') && invSet.has('band')) {
      if (level === 'beginner') return 'Нагрузка: резинка лёгкого или среднего натяжения';
      if (level === 'expert') return 'Нагрузка: тугая резинка или двойное натяжение в пике';
      return 'Нагрузка: среднее/тугое натяжение с фиксацией 1 сек';
    }

    if (gear.includes('ankle_weights_1') && invSet.has('ankle_weights_1')) {
      return 'Нагрузка: утяжелители 1 кг на голень · плавный контроль без рывка';
    }

    if (gear.includes('jump_rope') && invSet.has('jump_rope')) {
      if (level === 'beginner') return 'Нагрузка: мягкий ритм без спешки';
      if (level === 'expert') return 'Нагрузка: высокий темп и интервальные ускорения';
      return 'Нагрузка: ровный бодрый темп на носках';
    }

    return 'Нагрузка: рабочий темп без потери техники';
  }

  // По 2 НОВЫЕ альтернативы к каждому базовому упражнению (строго на ту же группу мышц)
  const NEW_ALTERNATIVES_META = {
    goblet_squat: [
      { id: 'alt_bulgarian_split_squat', name: 'Болгарские сплит-приседания (нога на опоре)', gear: ['dumbbells_3_10', 'bodyweight'], muscles: ['Квадрицепсы', 'Ягодичные', 'Баланс'], tips: 'Задняя стопа на диване/стуле, опускайся плавно вниз, колено передней ноги над стопой.' },
      { id: 'alt_wall_sit_hold', name: 'Стульчик у стены (изометрия на квадрицепс)', gear: ['bodyweight'], muscles: ['Квадрицепсы', 'Ягодичные', 'Кор'], tips: 'Спина плотно прижата к стене, угол в коленях 90°, держи напряжение без рывков.' }
    ],
    sumo_squat_glutes: [
      { id: 'alt_curtsy_lunge', name: 'Реверанс-выпады на ягодицы', gear: ['dumbbells_3_10', 'bodyweight'], muscles: ['Ягодичные', 'Внутренняя поверхность бедра'], tips: 'Уводи заднюю ногу по диагонали назад, корпус держи ровно.' },
      { id: 'alt_frog_pump', name: 'Ягодичные подъёмы «Лягушка»', gear: ['dumbbells_3_10', 'bodyweight'], muscles: ['Ягодичные', 'Приводящие мышцы бедра'], tips: 'Стопы сведены вместе, колени разведены в стороны, поднимай таз до пикового сжатия.' }
    ],
    bodyweight_squat: [
      { id: 'alt_step_up_chair', name: 'Зашагивания на устойчивую опору (стул/тумба)', gear: ['bodyweight'], muscles: ['Квадрицепсы', 'Ягодичные'], tips: 'Толкайся опорной пяткой, не отпрыгивай задней ногой.' },
      { id: 'alt_pulse_squat', name: 'Пульсирующие полуприседания', gear: ['bodyweight'], muscles: ['Квадрицепсы', 'Ягодичные'], tips: 'Держи таз в нижней трети амплитуды и делай короткие плавные пружинки.' }
    ],
    romanian_deadlift: [
      { id: 'alt_single_leg_rdl', name: 'Тяга на одной ноге («Ласточка»)', gear: ['dumbbells_3_10', 'bodyweight'], muscles: ['Задняя поверхность бедра', 'Ягодичные', 'Кор'], tips: 'Таз закрыт, спина прямая, задняя нога уходит назад в линию с корпусом.' },
      { id: 'alt_good_morning', name: 'Наклоны «Доброе утро» со штангой/резинкой', gear: ['barbell', 'band', 'bodyweight'], muscles: ['Бицепс бедра', 'Ягодичные', 'Разгибатели спины'], tips: 'Отводи таз назад при чуть согнутых коленях, спину держи абсолютно ровной.' }
    ],
    glute_bridge: [
      { id: 'alt_single_leg_glute_bridge', name: 'Ягодичный мостик на одной ноге', gear: ['bodyweight'], muscles: ['Ягодичные', 'Задняя поверхность бедра'], tips: 'Вторая нога выпрямлена вверх, не допускай перекоса таза.' },
      { id: 'alt_march_glute_bridge', name: 'Шагающий ягодичный мостик', gear: ['bodyweight'], muscles: ['Ягодичные', 'Кор', 'Бицепс бедра'], tips: 'Удерживай таз на весу и поочерёдно отрывай стопы от пола на пару сантиметров.' }
    ],
    weighted_glute_bridge: [
      { id: 'alt_hip_thrust_sofa', name: 'Ягодичный мост лопатками на опоре (хип-траст)', gear: ['dumbbells_3_10', 'barbell'], muscles: ['Большая ягодичная', 'Задняя поверхность бедра'], tips: 'Упри лопатки в диван, выжимай таз до прямой линии корпуса.' },
      { id: 'alt_banded_bridge_abduction', name: 'Мостик с разведением коленей с резинкой', gear: ['band'], muscles: ['Большая и средняя ягодичные'], tips: 'В верхней точке плавно разведи колени в стороны, преодолевая резинку.' }
    ],
    lunges_dumbbells: [
      { id: 'alt_walking_lunges', name: 'Шагающие выпады по комнате', gear: ['dumbbells_3_10', 'bodyweight'], muscles: ['Квадрицепсы', 'Ягодичные'], tips: 'Плавный перекат через пятку, колено задней ноги почти касается пола.' },
      { id: 'alt_side_lunges', name: 'Боковые выпады', gear: ['dumbbells_3_10', 'bodyweight'], muscles: ['Ягодичные', 'Внутренняя и внешняя части бедра'], tips: 'Отводи таз назад над опорной ногой, вторую ногу держи прямой.' }
    ],
    reverse_lunges_bw: [
      { id: 'alt_split_squat_iso', name: 'Статический выпад с паузой внизу', gear: ['bodyweight'], muscles: ['Квадрицепсы', 'Ягодичные'], tips: 'Зафиксируйся в нижней точке на 2 секунды, затем плавно поднимись.' },
      { id: 'alt_cossack_squat', name: 'Приседания «Казак» (перекаты в стороны)', gear: ['bodyweight'], muscles: ['Бедро', 'Ягодичные', 'Мобильность'], tips: 'Пятки на полу, корпус держи максимально вертикально.' }
    ],
    donkey_kicks_ankle: [
      { id: 'alt_fire_hydrant', name: 'Пожарный гидрант (отведение согнутой ноги в сторону)', gear: ['band', 'ankle_weights_1', 'bodyweight'], muscles: ['Средняя ягодичная', 'Внешнее бедро'], tips: 'Не заваливай таз, поднимай колено до параллели с полом.' },
      { id: 'alt_straight_leg_kickback', name: 'Махи прямой ногой назад стоя в наклоне', gear: ['ankle_weights_1', 'band', 'bodyweight'], muscles: ['Большая ягодичная', 'Задняя поверхность бедра'], tips: 'Упри руки в опору, делай плавный мах без прогиба в пояснице.' }
    ],
    side_leg_raises_band: [
      { id: 'alt_clamshell', name: 'Упражнение «Ракушка» лёжа на боку', gear: ['band', 'bodyweight'], muscles: ['Средняя и малая ягодичные'], tips: 'Стопы прижаты друг к другу, плавно раскрывай верхнее колено.' },
      { id: 'alt_monster_walk', name: 'Приставные шаги в полуприседе с резинкой', gear: ['band'], muscles: ['Средняя ягодичная', 'Бёдра'], tips: 'Держи резинку в постоянном натяжении, колени не своди внутрь.' }
    ],
    floor_press: [
      { id: 'alt_close_grip_floor_press', name: 'Жим узким хватом лёжа на полу', gear: ['dumbbells_3_10', 'barbell'], muscles: ['Грудные', 'Трицепсы'], tips: 'Держи локти ближе к корпусу, вверху прожимай грудь и трицепс.' },
      { id: 'alt_decline_pushups', name: 'Отжимания с ногами на опоре (на верх груди)', gear: ['bodyweight'], muscles: ['Грудные', 'Передние дельты', 'Трицепсы'], tips: 'Поясница не провисает, опускайся подконтрольно к полу.' }
    ],
    dumbbell_flyes_floor: [
      { id: 'alt_svend_press', name: 'Сведение и жим диска/гантели перед грудью (Свенд-пресс)', gear: ['dumbbells_3_10'], muscles: ['Внутренняя часть грудных', 'Передние дельты'], tips: 'Сильно сдавливай снаряд ладонями и выпрямляй руки вперёд.' },
      { id: 'alt_band_chest_fly', name: 'Сведение рук перед собой с резинкой', gear: ['band'], muscles: ['Грудные мышцы', 'Передние дельты'], tips: 'Натяни резинку за спиной и своди кисти по дуге перед грудью.' }
    ],
    pushups: [
      { id: 'alt_incline_pushups', name: 'Отжимания с руками на опоре (облегчённый угол)', gear: ['bodyweight'], muscles: ['Грудные', 'Трицепсы', 'Кор'], tips: 'Ладони на краю дивана/стола, тело в одну прямую линию.' },
      { id: 'alt_tempo_knee_pushups', name: 'Медленные отжимания с колен (3 сек вниз)', gear: ['bodyweight'], muscles: ['Грудные', 'Трицепсы'], tips: 'Держи таз подкрученным, не прогибай поясницу.' }
    ],
    diamond_pushups: [
      { id: 'alt_sphinx_pushups', name: 'Отжимания «Сфинкс» (разгибание на трицепс с пола)', gear: ['bodyweight'], muscles: ['Трицепсы', 'Плечи'], tips: 'Опускайся на предплечья и мощно выталкивай себя на прямые руки.' },
      { id: 'alt_tricep_kickback', name: 'Разгибание рук назад с гантелями в наклоне', gear: ['dumbbells_3_10'], muscles: ['Трицепсы'], tips: 'Локти зафиксированы прижатыми к корпусу, разгибай только предплечье.' }
    ],
    bent_over_row: [
      { id: 'alt_single_arm_row', name: 'Тяга одной гантели в наклоне с опорой', gear: ['dumbbells_3_10'], muscles: ['Широчайшие', 'Середина спины', 'Бицепс'], tips: 'Упрись свободной рукой в стул/диван, тяни локоть к тазу.' },
      { id: 'alt_renegade_row', name: 'Тяга гантелей в планке (ренегат-роу)', gear: ['dumbbells_3_10'], muscles: ['Спина', 'Кор', 'Плечи'], tips: 'Стопы шире плеч, при тяге не разворачивай таз.' }
    ],
    band_row: [
      { id: 'alt_band_pull_apart', name: 'Разведение фитнес-резинки перед грудью', gear: ['band'], muscles: ['Задние дельты', 'Ромбовидные', 'Спина'], tips: 'Руки прямые, растягивай резинку до касания груди.' },
      { id: 'alt_reverse_snow_angel', name: '«Обратный ангел» лёжа на животе', gear: ['bodyweight'], muscles: ['Спина', 'Задние дельты', 'Осанка'], tips: 'Плавно веди прямые руки от бёдер над головой, сводя лопатки.' }
    ],
    band_face_pull: [
      { id: 'alt_ytw_raises', name: 'Подъёмы рук Y-T-W лёжа на животе', gear: ['bodyweight'], muscles: ['Задние дельты', 'Ромбовидные', 'Трапеции'], tips: 'Выполняй без рывков, задерживайся на 1 секунду в каждой букве.' },
      { id: 'alt_bent_over_rear_delt', name: 'Разведение гантелей в наклоне на заднюю дельту', gear: ['dumbbells_3_10'], muscles: ['Задние дельты', 'Верх спины'], tips: 'Наклони корпус почти параллельно полу, поднимай локти в стороны.' }
    ],
    superman_back: [
      { id: 'alt_bird_dog', name: '«Птица-собака» (разноимённые подъёмы на четвереньках)', gear: ['bodyweight'], muscles: ['Разгибатели спины', 'Кор', 'Ягодичные'], tips: 'Вытягивай руку и противоположную ногу в одну линию без прогиба.' },
      { id: 'alt_swimmers', name: '«Пловец» лёжа на животе', gear: ['bodyweight'], muscles: ['Поясница', 'Спина', 'Ягодичные'], tips: 'Поочерёдно плавно поднимай правую руку и левую ногу.' }
    ],
    overhead_press: [
      { id: 'alt_arnold_press', name: 'Жим Арнольда с разворотом кистей', gear: ['dumbbells_3_10'], muscles: ['Передние и средние дельты', 'Трицепс'], tips: 'Начинай ладонями к лицу, в процессе жима разворачивай их вперёд.' },
      { id: 'alt_band_shoulder_press', name: 'Жим резинки стоя вверх', gear: ['band'], muscles: ['Дельты', 'Трицепсы'], tips: 'Наступи на резинку, напряги пресс и выжми руки вверх.' }
    ],
    lateral_raises: [
      { id: 'alt_front_raises', name: 'Подъёмы гантелей/резинки перед собой', gear: ['dumbbells_3_10', 'band'], muscles: ['Передние дельты'], tips: 'Поднимай руки до уровня глаз без раскачки спиной.' },
      { id: 'alt_scaption_raises', name: 'Подъёмы рук по диагонали (скапция)', gear: ['dumbbells_3_10', 'band'], muscles: ['Средние и передние дельты'], tips: 'Веди руки под углом ~30° вперёд от плоскости тела.' }
    ],
    pike_pushups: [
      { id: 'alt_handstand_wall_hold', name: 'Упор на руках у стены (изометрия плеч)', gear: ['bodyweight'], muscles: ['Дельты', 'Трицепсы', 'Кор'], tips: 'Держи корпус напряжённым, дыши ровно.' },
      { id: 'alt_shoulder_taps_plank', name: 'Касание плеч в высокой планке', gear: ['bodyweight'], muscles: ['Плечи', 'Кор'], tips: 'Не раскачивай таз, мягко касайся противоположного плеча.' }
    ],
    bicep_curls: [
      { id: 'alt_concentration_curl', name: 'Концентрированный подъём на бицепс сидя', gear: ['dumbbells_3_10'], muscles: ['Бицепс'], tips: 'Упри локоть во внутреннюю часть бедра, поднимай гантель без читинга.' },
      { id: 'alt_zottman_curl', name: 'Сгибания Зоттмана (разворот кистей вниз)', gear: ['dumbbells_3_10'], muscles: ['Бицепсы', 'Предплечья'], tips: 'Поднимай ладонями вверх, наверху поверни вниз и медленно опусти.' }
    ],
    hammer_curls: [
      { id: 'alt_cross_body_hammer', name: 'Перекрёстные «молотки» к противоположному плечу', gear: ['dumbbells_3_10'], muscles: ['Брахиалис', 'Бицепс', 'Предплечья'], tips: 'Веди гантель по диагонали к груди, удерживая локоть неподвижно.' },
      { id: 'alt_reverse_curl', name: 'Сгибания рук обратным хватом (на предплечья)', gear: ['dumbbells_3_10', 'barbell', 'band'], muscles: ['Предплечья', 'Брахиалис'], tips: 'Держи ладони направленными вниз на протяжении всего движения.' }
    ],
    towel_isometric_curl: [
      { id: 'alt_doorframe_bicep_pull', name: 'Подтягивания на бицепс у дверного косяка', gear: ['bodyweight'], muscles: ['Бицепсы', 'Предплечья'], tips: 'Возьмись за край косяка и плавно притягивай корпус силой рук.' },
      { id: 'alt_backpack_curl', name: 'Сгибания на бицепс с рюкзаком', gear: ['bodyweight'], muscles: ['Бицепсы'], tips: 'Нагрузи рюкзак книгами/бутылками и выполняй чистые сгибания.' }
    ],
    overhead_tricep_ext: [
      { id: 'alt_skull_crusher_floor', name: 'Французский жим лёжа на полу к затылку', gear: ['dumbbells_3_10', 'barbell'], muscles: ['Трицепсы'], tips: 'Держи плечи вертикально, сгибай только локти.' },
      { id: 'alt_band_tricep_pushdown', name: 'Разгибания рук на трицепс с резинкой', gear: ['band'], muscles: ['Трицепсы'], tips: 'Прижми локти к бокам и полностью выпрями руки вниз.' }
    ],
    chair_tricep_dips: [
      { id: 'alt_floor_tricep_dips', name: 'Обратные отжимания с пола (краб)', gear: ['bodyweight'], muscles: ['Трицепсы', 'Передние дельты'], tips: 'Пальцы смотрят вперёд, сгибай локти строго назад.' },
      { id: 'alt_close_pushup_knees', name: 'Узкие отжимания с колен (акцент на трицепс)', gear: ['bodyweight'], muscles: ['Трицепсы', 'Грудные'], tips: 'Локти скользят вдоль рёбер при опускании.' }
    ],
    trapezoid_shrugs: [
      { id: 'alt_band_shrugs', name: 'Шраги с фитнес-резинкой (пиковая пауза)', gear: ['band'], muscles: ['Верхние трапеции', 'Шея'], tips: 'Подними плечи к ушам и задержи на 2 секунды.' },
      { id: 'alt_farmers_walk', name: '«Походка фермера» с тяжёлым хватом', gear: ['dumbbells_3_10'], muscles: ['Трапеции', 'Предплечья', 'Кор'], tips: 'Держи спину идеально ровно, плечи чуть отведены назад.' }
    ],
    neck_isometric_holds: [
      { id: 'alt_neck_towel_resistance', name: 'Сопротивление шеи с полотенцем (затылок)', gear: ['bodyweight'], muscles: ['Задняя группа мышц шеи', 'Трапеции'], tips: 'Придерживай полотенце руками и мягко дави затылком назад.' },
      { id: 'alt_chin_tucks', name: 'Ретракция подбородка (втягивание шеи)', gear: ['bodyweight'], muscles: ['Глубокие сгибатели шеи', 'Осанка'], tips: 'Плавно задвигай подбородок назад, вытягивая макушку вверх.' }
    ],
    neck_flexion_extension_lying: [
      { id: 'alt_neck_side_raises_lying', name: 'Боковые подъёмы головы лёжа на боку', gear: ['bodyweight'], muscles: ['Боковые мышцы шеи'], tips: 'Медленно тяни ухо к плечу по 8–10 повторений на каждую сторону.' },
      { id: 'alt_neck_rotation_lying', name: 'Плавные повороты головы на весу лёжа на спине', gear: ['bodyweight'], muscles: ['Грудино-ключично-сосцевидные'], tips: 'Затылок слегка приподнят, повороты в спокойном темпе без боли.' }
    ],
    plank_ankle_taps: [
      { id: 'alt_dead_bug', name: '«Мёртвый жук» (стабилизация поясницы)', gear: ['bodyweight'], muscles: ['Прямая и поперечная мышцы живота'], tips: 'Поясница намертво прижата к полу, вытягивай противоположные руку и ногу.' },
      { id: 'alt_side_plank', name: 'Боковая планка (поочерёдно на стороны)', gear: ['bodyweight'], muscles: ['Косые мышцы живота', 'Стабилизаторы'], tips: 'Тело вытянуто в струну, таз не провисает к полу.' }
    ],
    bicycle_crunches: [
      { id: 'alt_russian_twist', name: 'Русские скручивания сидя (повороты корпуса)', gear: ['dumbbells_3_10', 'bodyweight'], muscles: ['Косые мышцы живота', 'Пресс'], tips: 'Держи спину прямой, поворачивай грудную клетку в стороны.' },
      { id: 'alt_heel_touches', name: 'Касания пяток лёжа на спине («Пингвин»)', gear: ['bodyweight'], muscles: ['Косые мышцы пресса'], tips: 'Лопатки приподняты, поочерёдно тянись ладонями к пяткам.' }
    ],
    jump_rope_intervals: [
      { id: 'alt_high_knees', name: 'Бег на месте с высоким подниманием колен', gear: ['bodyweight'], muscles: ['Кардио', 'Ноги', 'Кор'], tips: 'Мягкое приземление на носки, активная работа руками.' },
      { id: 'alt_mountain_climbers', name: '«Скалолаз» в высокой планке', gear: ['bodyweight'], muscles: ['Кардио', 'Пресс', 'Плечи'], tips: 'Поочерёдно подтягивай колени к груди в ровном темпе.' }
    ],
    jumping_jacks: [
      { id: 'alt_skater_jumps', name: 'Прыжки «Конькобежец» из стороны в сторону', gear: ['bodyweight'], muscles: ['Кардио', 'Ягодичные', 'Ноги'], tips: 'Мягкий перепрыг с ноги на ногу с балансом.' },
      { id: 'alt_fast_feet', name: 'Быстрый семенящий бег на месте (футворк)', gear: ['bodyweight'], muscles: ['Кардио', 'Икроножные'], tips: 'Колени чуть согнуты, максимально лёгкие частые касания носками.' }
    ]
  };

  Object.keys(NEW_ALTERNATIVES_META).forEach((baseId) => {
    if (!EXERCISES[baseId]) return;
    const alts = NEW_ALTERNATIVES_META[baseId];
    const basePhases = EXERCISES[baseId].phases;
    EXERCISES[baseId].alternatives = alts.map((a) => a.id);

    alts.forEach((a) => {
      if (!EXERCISES[a.id]) {
        EXERCISES[a.id] = {
          id: a.id,
          name: a.name,
          gear: a.gear,
          fallback: baseId,
          genderFocus: EXERCISES[baseId].genderFocus || 'all',
          muscles: a.muscles,
          youtubeUrl: youtubeSearchUrl(a.name + ' техника выполнения'),
          tips: a.tips,
          phases: basePhases,
          alternatives: [baseId, ...alts.filter((x) => x.id !== a.id).map((x) => x.id)]
        };
      }
    });
  });

  // Таймеры для кардио и статических упражнений
  const TIMED_EXERCISES = {
    jump_rope_intervals: { beginner: 60, experienced: 120, expert: 180 },
    jumping_jacks: { beginner: 40, experienced: 50, expert: 60 },
    plank_ankle_taps: { beginner: 30, experienced: 45, expert: 60 },
    superman_back: { beginner: 30, experienced: 45, expert: 60 },
    neck_isometric_holds: { beginner: 30, experienced: 45, expert: 60 },
    alt_wall_sit_hold: { beginner: 30, experienced: 45, expert: 60 },
    alt_handstand_wall_hold: { beginner: 25, experienced: 40, expert: 60 },
    alt_side_plank: { beginner: 30, experienced: 45, expert: 60 },
    alt_high_knees: { beginner: 30, experienced: 45, expert: 60 },
    alt_mountain_climbers: { beginner: 30, experienced: 45, expert: 60 },
    alt_skater_jumps: { beginner: 30, experienced: 45, expert: 60 },
    alt_fast_feet: { beginner: 30, experienced: 45, expert: 60 }
  };

  Object.keys(TIMED_EXERCISES).forEach((id) => {
    if (EXERCISES[id]) {
      EXERCISES[id].isTimed = true;
      EXERCISES[id].workSecByLevel = TIMED_EXERCISES[id];
    }
  });

  function getAlternativesForExercise(exId, inventory = []) {
    const base = EXERCISES[exId];
    if (!base || !Array.isArray(base.alternatives)) return [];
    const invSet = new Set(Array.isArray(inventory) ? inventory : []);
    return base.alternatives
      .map((id) => EXERCISES[id])
      .filter(Boolean)
      .filter((ex) => {
        const gear = ex.gear || ['bodyweight'];
        return gear.includes('bodyweight') || gear.some((g) => invSet.has(g));
      })
      .slice(0, 2);
  }

  window.RitmCatalog = {
    GEAR_LABELS,
    LEVEL_CONFIGS,
    GOALS,
    EXERCISES,
    WARMUP_STEPS,
    buildWorkoutForGoal,
    getExerciseGearText,
    getRecommendedWeightHint,
    getAlternativesForExercise
  };
})();