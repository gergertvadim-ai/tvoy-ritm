(function () {
  const GEAR_LABELS = {
    dumbbells_3_10: 'Гантели (3–10 кг)',
    barbell: 'Штанга / гриф',
    jump_rope: 'Скакалка',
    band: 'Фитнес-резинка',
    ankle_weights_1: 'Утяжелители 1 кг',
    pullup_bar: 'Турник',
    kettlebell: 'Гиря',
    bench_chair: 'Стул / скамья / диван',
    long_band: 'Длинная резинка-петля',
    ab_wheel: 'Ролик для пресса',
    fitball: 'Фитбол',
    bodyweight: 'Без инвентаря'
  };

  const CONTRAINDICATIONS = [
    { id: 'none', label: 'Ограничений нет' },
    { id: 'no_back_pain', label: 'Бережно к спине / пояснице' },
    { id: 'no_knees', label: 'Бережно к коленям' },
    { id: 'no_cardio_jumps', label: 'Без прыжков и высокого пульса' },
    { id: 'no_wrists', label: 'Бережно к запястьям' },
    { id: 'no_shoulders', label: 'Бережно к плечам' },
    { id: 'no_neck', label: 'Бережно к шее' }
  ];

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
    return `https://rutube.ru/search/?query=${encodeURIComponent(query)}`;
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
      tips: 'Дави головой в ладонь (лоб, затылок, правый и левый висок) без рывков и боли, равномерно распределяя время подхода между 4 направлениями.',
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

  function isExerciseAllowedByContra(ex, contraSet) {
    if (!ex || !contraSet || contraSet.size === 0) return true;
    const tags = Array.isArray(ex.contraTags) ? ex.contraTags : [];
    return !tags.some((t) => contraSet.has(t));
  }

  function buildWorkoutForGoal({
    goalId = 'toning',
    stage = 1,
    level = 'experienced',
    dayIndex = 0,
    inventory = [],
    contraindications = [],
    gender = 'male'
  }) {
    const goal = GOALS[goalId] || GOALS.toning;
    const lvlCfg = LEVEL_CONFIGS[level] || LEVEL_CONFIGS.experienced;
    const invSet = new Set(Array.isArray(inventory) ? inventory : []);
    const contraSet = new Set(
      (Array.isArray(contraindications) ? contraindications : []).filter((x) => x && x !== 'none')
    );
    const normalizedGender = gender === 'female' ? 'female' : 'male';
    const normalizedStage = [1, 2, 3].includes(Number(stage)) ? Number(stage) : 1;
    const normalizedDay = ((Number(dayIndex) || 0) % 3 + 3) % 3;

    const genderMatrix = PROGRAM_SPLITS[normalizedGender] || PROGRAM_SPLITS.male;
    const goalMatrix = genderMatrix[goal.id] || genderMatrix.toning;
    const stageDays = goalMatrix[normalizedStage] || goalMatrix[1];
    const dayPlan = stageDays[normalizedDay] || stageDays[0];

    // Приоритетно добавляем безопасные упражнения под новый инвентарь пользователя
    const newGearOrder = Object.keys(NEW_GEAR_EXERCISES).filter((id) => {
      const ex = EXERCISES[id];
      const gear = (ex && ex.gear) || [];
      return gear.some((g) => invSet.has(g)) && isExerciseAllowedByContra(ex, contraSet);
    });
    // Смещаем стартовую точку по дню, чтобы новый инвентарь распределялся по дням 1-3
    const rotatedGearIds =
      newGearOrder.length > 0
        ? newGearOrder.slice(normalizedDay % newGearOrder.length).concat(newGearOrder.slice(0, normalizedDay % newGearOrder.length)).slice(0, 2)
        : [];

    const safeBasePool = [
      'glute_bridge', 'alt_dead_bug', 'alt_bird_dog', 'superman_back', 'alt_clamshell',
      'alt_frog_pump', 'alt_heel_touches', 'alt_reverse_snow_angel', 'alt_ytw_raises',
      'alt_chin_tucks', 'alt_wall_sit_hold', 'alt_side_plank', 'band_row', 'floor_press',
      'bicep_curls', 'hammer_curls', 'towel_isometric_curl'
    ];

    const fallbackPool = normalizedGender === 'male'
      ? ['pushups', 'diamond_pushups', 'pike_pushups', 'towel_isometric_curl', 'chair_tricep_dips', 'neck_isometric_holds', 'neck_flexion_extension_lying', 'superman_back', 'bodyweight_squat', 'plank_ankle_taps', ...safeBasePool]
      : ['glute_bridge', 'sumo_squat_glutes', 'reverse_lunges_bw', 'superman_back', 'chair_tricep_dips', 'pushups', 'plank_ankle_taps', 'bicycle_crunches', 'jumping_jacks', ...safeBasePool];

    const candidateIds = [...rotatedGearIds, ...dayPlan.ids, ...fallbackPool];
    const picked = [];
    const seen = new Set();

    for (const id of candidateIds) {
      const resolved = resolveExercise(id, invSet, seen);
      if (!resolved || seen.has(resolved.id)) continue;
      if (!isExerciseAllowedByContra(resolved, contraSet)) continue;
      seen.add(resolved.id);
      picked.push(resolved);
      if (picked.length >= goal.exerciseCount) break;
    }

    // Если из-за строгих ограничений осталось меньше упражнений — добираем любым безопасным
    if (picked.length < goal.exerciseCount) {
      for (const ex of Object.values(EXERCISES)) {
        if (seen.has(ex.id)) continue;
        const gear = ex.gear || ['bodyweight'];
        const hasGear = gear.includes('bodyweight') || gear.some((g) => invSet.has(g));
        if (!hasGear || !isExerciseAllowedByContra(ex, contraSet)) continue;
        seen.add(ex.id);
        picked.push(ex);
        if (picked.length >= goal.exerciseCount) break;
      }
    }

    const setsPerExercise = Math.max(2, lvlCfg.sets + (goal.setsDelta || 0) + (normalizedStage >= 3 ? 1 : 0));
    const estDurationMin = Math.max(
      12,
      Math.round(picked.length * lvlCfg.minPerEx * (0.9 + normalizedStage * 0.08))
    );
    // Суммируем калории по каждому упражнению (учитывает кардио/скакалку, уровень, этап и пол)
    const rawKcalSum = picked.reduce(
      (sum, ex) =>
        sum +
        estimateExerciseKcal(ex, {
          level,
          sets: setsPerExercise,
          gender: normalizedGender,
          goalId: goal.id,
          stage: normalizedStage
        }),
      0
    );
    const estKcal = Math.max(40, Math.round(rawKcalSum));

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

  // Хелперы для компактной и точной отрисовки 3-фазных SVG-схем (цвета строго через CSS-переменные)
  const _B = 'var(--text-primary)';
  const _L = 'var(--accent-lime)';
  const _C = 'var(--accent-coral)';
  const _M = 'var(--text-muted)';

  const svgHead = (cx, cy, c = _B, r = 10) =>
    `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${c}" stroke-width="3.2"/>`;
  const svgSeg = (x1, y1, x2, y2, c = _B, w = 3.8) =>
    `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${c}" stroke-width="${w}" stroke-linecap="round"/>`;
  const svgPoly = (pts, c = _B, w = 3.8) =>
    `<polyline points="${pts}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
  const svgDb = (cx, cy, w = 14, h = 7) =>
    `<rect x="${cx - w / 2}" y="${cy - h / 2}" width="${w}" height="${h}" rx="2.5" fill="${_C}"/>`;
  const svgBox = (x, y, w, h) =>
    `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="3" fill="rgba(255,255,255,0.08)" stroke="${_M}" stroke-width="2"/>`;
  const svgWall = (x, y1 = 16, y2 = 132) =>
    `<line x1="${x}" y1="${y1}" x2="${x}" y2="${y2}" stroke="${_M}" stroke-width="4" stroke-linecap="round" stroke-dasharray="6 4"/>`;
  const svgBand = (x1, y1, x2, y2) =>
    `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${_C}" stroke-width="2.6" stroke-dasharray="5 3" stroke-linecap="round"/>`;
  const svgArr = (x1, y1, x2, y2, c = _C) =>
    `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${c}" stroke-width="2" stroke-dasharray="3 3" stroke-linecap="round"/><circle cx="${x2}" cy="${y2}" r="2.8" fill="${c}"/>`;
  const altPh = (c1, s1, c2, s2, c3, s3) => [
    { caption: c1, svg: makeStickSvg(s1) },
    { caption: c2, svg: makeStickSvg(s2) },
    { caption: c3, svg: makeStickSvg(s3) }
  ];

  // Новые 18 упражнений под расширенный домашний инвентарь (по 3 на каждый предмет)
  const NEW_GEAR_EXERCISES = {
    // === ТУРНИК (pullup_bar) ===
    pullups_standard: {
      id: 'pullups_standard',
      name: 'Подтягивания широким / средним хватом',
      gear: ['pullup_bar'],
      fallback: 'band_row',
      genderFocus: 'all',
      muscles: ['Широчайшие', 'Середина спины', 'Бицепс', 'Кор'],
      tips: 'Тяни грудь к перекладине, своди лопатки, внизу не бросай корпус рывком.',
      kcalPerSet: 10.6,
      alternatives: ['pullups_chinup', 'long_band_row', 'band_row'],
      phases: [
        {
          caption: '1. Вис на турнике: хват чуть шире плеч, корпус ровный, плечи собраны.',
          svg: makeStickSvg(svgSeg(74, 20, 186, 20, _M, 4.5) + svgHead(130, 56) + svgSeg(130, 66, 130, 96) + svgSeg(130, 96, 124, 126) + svgSeg(130, 96, 136, 126) + svgSeg(124, 66, 102, 22, _L) + svgSeg(136, 66, 158, 22, _L))
        },
        {
          caption: '2. Подъём вверх: веди локти к рёбрам до уровня подбородка над перекладиной.',
          svg: makeStickSvg(svgSeg(74, 20, 186, 20, _M, 4.5) + svgHead(130, 26, _L) + svgSeg(130, 36, 130, 74, _L, 4.2) + svgSeg(130, 74, 124, 106) + svgSeg(130, 74, 136, 106) + svgPoly('124,42 104,48 102,22', _L, 4) + svgPoly('136,42 156,48 158,22', _L, 4) + svgArr(176, 68, 176, 30, _C))
        },
        {
          caption: '3. Плавное опускание в полный контроль без раскачки.',
          svg: makeStickSvg(svgSeg(74, 20, 186, 20, _M, 4.5) + svgHead(130, 44, _C) + svgSeg(130, 54, 130, 88) + svgSeg(130, 88, 124, 118) + svgSeg(130, 88, 136, 118) + svgPoly('124,56 106,40 102,22', _C) + svgPoly('136,56 154,40 158,22', _C) + svgArr(176, 30, 176, 66, _L))
        }
      ]
    },
    pullups_chinup: {
      id: 'pullups_chinup',
      name: 'Подтягивания обратным хватом (акцент на бицепс)',
      gear: ['pullup_bar'],
      fallback: 'bicep_curls',
      genderFocus: 'all',
      muscles: ['Бицепс', 'Широчайшие', 'Предплечья'],
      tips: 'Ладони к себе на ширине плеч, прожимай бицепс в верхней точке.',
      kcalPerSet: 10.2,
      alternatives: ['pullups_standard', 'bicep_curls', 'towel_isometric_curl'],
      phases: [
        {
          caption: '1. Вис обратным хватом на ширине плеч, корпус подтянут.',
          svg: makeStickSvg(svgSeg(78, 20, 182, 20, _M, 4.5) + svgHead(130, 56) + svgSeg(130, 66, 130, 96) + svgSeg(130, 96, 126, 126) + svgSeg(130, 96, 134, 126) + svgSeg(126, 66, 116, 22, _L) + svgSeg(134, 66, 144, 22, _L))
        },
        {
          caption: '2. Подтянись вверх, удерживая локти близко к корпусу.',
          svg: makeStickSvg(svgSeg(78, 20, 182, 20, _M, 4.5) + svgHead(130, 24, _L) + svgSeg(130, 34, 130, 74, _L, 4.2) + svgSeg(130, 74, 126, 106) + svgSeg(130, 74, 134, 106) + svgPoly('126,42 114,52 116,22', _L, 4) + svgPoly('134,42 146,52 144,22', _L, 4) + svgArr(172, 66, 172, 28, _C))
        },
        {
          caption: '3. Медленно вернись в исходный вис, полностью контролируя движение.',
          svg: makeStickSvg(svgSeg(78, 20, 182, 20, _M, 4.5) + svgHead(130, 42, _C) + svgSeg(130, 52, 130, 86) + svgSeg(130, 86, 126, 116) + svgSeg(130, 86, 134, 116) + svgPoly('126,56 116,42 116,22', _C) + svgPoly('134,56 144,42 144,22', _C))
        }
      ]
    },
    hanging_leg_raises: {
      id: 'hanging_leg_raises',
      name: 'Подъём коленей / ног в висе на турнике',
      gear: ['pullup_bar'],
      fallback: 'alt_dead_bug',
      genderFocus: 'all',
      muscles: ['Нижний пресс', 'Кор', 'Предплечья'],
      tips: 'Не раскачивайся: подкручивай таз вверх на выдохе и плавно опускай ноги.',
      kcalPerSet: 8.6,
      alternatives: ['bicycle_crunches', 'alt_dead_bug', 'fitball_crunch'],
      phases: [
        {
          caption: '1. Ровный вис на перекладине без раскачки.',
          svg: makeStickSvg(svgSeg(82, 18, 178, 18, _M, 4.5) + svgHead(130, 52) + svgSeg(130, 62, 130, 92) + svgSeg(130, 92, 128, 128) + svgSeg(126, 62, 116, 20, _L) + svgSeg(134, 62, 144, 20, _L))
        },
        {
          caption: '2. Подтяни колени (или прямые ноги) вверх, подкручивая таз к груди.',
          svg: makeStickSvg(svgSeg(82, 18, 178, 18, _M, 4.5) + svgHead(124, 52, _L) + svgSeg(124, 62, 124, 92, _L, 4.2) + svgPoly('124,92 158,74 166,94', _L, 4.2) + svgSeg(120, 62, 116, 20) + svgSeg(128, 62, 144, 20) + svgArr(152, 118, 162, 82, _C))
        },
        {
          caption: '3. Пауза 1 сек наверху и подконтрольное опускание вниз.',
          svg: makeStickSvg(svgSeg(82, 18, 178, 18, _M, 4.5) + svgHead(126, 52) + svgSeg(126, 62, 126, 92) + svgPoly('126,92 146,106 146,126', _C) + svgSeg(122, 62, 116, 20) + svgSeg(130, 62, 144, 20) + svgArr(162, 82, 152, 118, _L))
        }
      ]
    },

    // === ГИРЯ (kettlebell) ===
    kb_swing: {
      id: 'kb_swing',
      name: 'Махи гирей (свинг)',
      gear: ['kettlebell'],
      fallback: 'romanian_deadlift',
      genderFocus: 'all',
      muscles: ['Ягодичные', 'Задняя поверхность бедра', 'Спина', 'Кардио'],
      tips: 'Толкай гирю мощным движением таза вперёд, спина всегда прямая, руки — как верёвки.',
      isTimed: true,
      workSecByLevel: { beginner: 30, experienced: 40, expert: 50 },
      kcalPerMin: 11.4,
      alternatives: ['romanian_deadlift', 'jumping_jacks', 'kb_goblet_squat'],
      phases: [
        {
          caption: '1. Наклон таза назад, спина прямая, гиря уходит между бёдер.',
          svg: makeStickSvg(svgHead(154, 54) + svgSeg(146, 62, 108, 82, _B, 4.2) + svgPoly('108,82 118,108 118,130') + svgSeg(142, 66, 114, 102, _L) + `<circle cx="110" cy="108" r="8" fill="${_C}"/>`)
        },
        {
          caption: '2. Мощный толчок тазом вперёд — гиря вылетает на уровень груди.',
          svg: makeStickSvg(svgHead(124, 32, _L) + svgSeg(124, 42, 124, 84, _L, 4.2) + svgSeg(124, 84, 118, 130) + svgSeg(124, 84, 130, 130) + svgSeg(124, 52, 174, 56, _L, 4) + `<circle cx="182" cy="56" r="8" fill="${_C}"/>` + svgArr(134, 98, 172, 62, _C))
        },
        {
          caption: '3. Свободный спуск гири и мягкий приём тазом назад в следующий повтор.',
          svg: makeStickSvg(svgHead(142, 46, _C) + svgSeg(136, 56, 112, 82) + svgPoly('112,82 118,108 118,130') + svgSeg(134, 62, 146, 94, _C) + `<circle cx="148" cy="100" r="8" fill="${_C}"/>` + svgArr(176, 62, 142, 98, _L))
        }
      ]
    },
    kb_goblet_squat: {
      id: 'kb_goblet_squat',
      name: 'Гоблет-приседания с гирей у груди',
      gear: ['kettlebell'],
      fallback: 'goblet_squat',
      genderFocus: 'all',
      muscles: ['Квадрицепсы', 'Ягодичные', 'Кор'],
      tips: 'Держи гирю за рога у груди, локти вниз, пятки прижаты к полу.',
      kcalPerSet: 11.4,
      alternatives: ['goblet_squat', 'bodyweight_squat', 'bench_split_squat'],
      phases: [
        {
          caption: '1. Стопы чуть шире плеч, гиря плотно прижата к груди.',
          svg: makeStickSvg(svgHead(130, 32) + svgSeg(130, 42, 130, 84) + svgPoly('130,84 116,108 114,130') + svgPoly('130,84 144,108 146,130') + `<circle cx="130" cy="60" r="8.5" fill="${_C}"/>`)
        },
        {
          caption: '2. Опускайся в глубокий ровный присед, колени по линии носков.',
          svg: makeStickSvg(svgHead(122, 58, _L) + svgSeg(122, 68, 108, 102, _L, 4.2) + svgPoly('108,102 142,102 146,130', _L, 4) + `<circle cx="128" cy="82" r="8.5" fill="${_C}"/>` + svgArr(162, 52, 162, 86, _C))
        },
        {
          caption: '3. Толчок пятками вверх до полного выпрямления корпуса.',
          svg: makeStickSvg(svgHead(130, 30, _L) + svgSeg(130, 40, 130, 82, _L, 4.2) + svgPoly('130,82 116,108 114,130', _L) + svgPoly('130,82 144,108 146,130', _L) + `<circle cx="130" cy="58" r="8.5" fill="${_C}"/>`)
        }
      ]
    },
    kb_row: {
      id: 'kb_row',
      name: 'Тяга гири в наклоне к поясу',
      gear: ['kettlebell'],
      fallback: 'bent_over_row',
      genderFocus: 'all',
      muscles: ['Широчайшие', 'Середина спины', 'Бицепс'],
      tips: 'Корпус жёстко зафиксирован в наклоне, тяни локоть вдоль тела к тазу.',
      kcalPerSet: 9.8,
      alternatives: ['bent_over_row', 'alt_single_arm_row', 'long_band_row'],
      phases: [
        {
          caption: '1. Наклон корпуса с прямой спиной, гиря на вытянутой руке внизу.',
          svg: makeStickSvg(svgHead(162, 48) + svgSeg(152, 56, 106, 78, _B, 4) + svgPoly('106,78 114,106 116,130') + svgSeg(146, 60, 146, 102) + `<circle cx="146" cy="110" r="8" fill="${_C}"/>`)
        },
        {
          caption: '2. Потяни гирю к поясу, сводя лопатку к позвоночнику.',
          svg: makeStickSvg(svgHead(162, 48, _L) + svgSeg(152, 56, 106, 78, _L, 4.2) + svgPoly('106,78 114,106 116,130') + svgPoly('146,60 124,56 126,82', _L, 4) + `<circle cx="126" cy="88" r="8" fill="${_C}"/>` + svgArr(148, 104, 130, 82, _C))
        },
        {
          caption: '3. Пауза 1 сек наверху и плавное опускание вниз.',
          svg: makeStickSvg(svgHead(162, 48) + svgSeg(152, 56, 106, 78) + svgPoly('106,78 114,106 116,130') + svgSeg(146, 60, 142, 98, _C) + `<circle cx="142" cy="106" r="8" fill="${_C}"/>`)
        }
      ]
    },

    // === СТУЛ / СКАМЬЯ / ДИВАН (bench_chair) ===
    bench_pushups: {
      id: 'bench_pushups',
      name: 'Отжимания от скамьи / стула',
      gear: ['bench_chair'],
      fallback: 'pushups',
      genderFocus: 'all',
      muscles: ['Грудные', 'Трицепсы', 'Передние дельты', 'Кор'],
      tips: 'Ладони на устойчивой опоре, тело в одну линию, опускай грудь к краю.',
      kcalPerSet: 8.2,
      alternatives: ['pushups', 'alt_incline_pushups', 'floor_press'],
      phases: [
        {
          caption: '1. Упор руками в край устойчивого стула или дивана.',
          svg: makeStickSvg(svgBox(156, 82, 42, 50) + svgHead(154, 46) + svgSeg(146, 56, 86, 128, _B, 4) + svgSeg(144, 60, 162, 82))
        },
        {
          caption: '2. Опускайся грудью к опоре, локти под углом ~45°.',
          svg: makeStickSvg(svgBox(156, 82, 42, 50) + svgHead(168, 62, _L) + svgSeg(156, 72, 86, 128, _L, 4.2) + svgPoly('154,72 142,84 162,82', _L) + svgArr(144, 52, 158, 66, _C))
        },
        {
          caption: '3. Мощно выжми себя вверх до прямых рук.',
          svg: makeStickSvg(svgBox(156, 82, 42, 50) + svgHead(152, 44, _L) + svgSeg(144, 54, 86, 128, _L, 4.2) + svgSeg(142, 58, 162, 82, _L))
        }
      ]
    },
    bench_step_up: {
      id: 'bench_step_up',
      name: 'Зашагивания на стул / скамью на ягодицы',
      gear: ['bench_chair'],
      fallback: 'bodyweight_squat',
      genderFocus: 'all',
      muscles: ['Ягодичные', 'Квадрицепсы', 'Баланс'],
      tips: 'Вставай за счёт пятки опорной ноги на стуле, не отталкивайся задней.',
      kcalPerSet: 10.6,
      alternatives: ['alt_step_up_chair', 'lunges_dumbbells', 'glute_bridge'],
      phases: [
        {
          caption: '1. Одна стопа полностью стоит на устойчивом стуле.',
          svg: makeStickSvg(svgBox(142, 92, 54, 40) + svgHead(104, 34) + svgSeg(104, 44, 108, 84) + svgPoly('108,84 134,86 156,92', _L) + svgPoly('108,84 100,108 98,130'))
        },
        {
          caption: '2. Подними корпус вверх силой опорной ноги.',
          svg: makeStickSvg(svgBox(142, 92, 54, 40) + svgHead(162, 18, _L) + svgSeg(162, 28, 162, 62, _L, 4.2) + svgSeg(162, 62, 162, 92, _L, 4.2) + svgPoly('162,62 138,78 130,94') + svgArr(122, 60, 148, 30, _C))
        },
        {
          caption: '3. Плавно спустись на пол и повтори.',
          svg: makeStickSvg(svgBox(142, 92, 54, 40) + svgHead(116, 32) + svgSeg(116, 42, 118, 82) + svgPoly('118,82 140,86 156,92') + svgPoly('118,82 104,108 100,130', _L))
        }
      ]
    },
    bench_split_squat: {
      id: 'bench_split_squat',
      name: 'Болгарский выпад с ногой на стуле',
      gear: ['bench_chair'],
      fallback: 'reverse_lunges_bw',
      genderFocus: 'all',
      muscles: ['Квадрицепсы', 'Ягодичные', 'Баланс'],
      tips: 'Передняя стопа достаточно далеко впереди, опускайся плавно вниз.',
      kcalPerSet: 11.6,
      alternatives: ['alt_bulgarian_split_squat', 'reverse_lunges_bw', 'glute_bridge'],
      phases: [
        {
          caption: '1. Задняя стопа на краю стула/дивана, корпус ровный.',
          svg: makeStickSvg(svgBox(54, 94, 38, 38) + svgHead(142, 34) + svgSeg(142, 44, 138, 82) + svgPoly('138,82 104,96 76,94') + svgPoly('138,82 150,106 154,130'))
        },
        {
          caption: '2. Опускайся вниз до угла 90° в переднем колене.',
          svg: makeStickSvg(svgBox(54, 94, 38, 38) + svgHead(140, 56, _L) + svgSeg(140, 66, 134, 102, _L, 4.2) + svgPoly('134,102 108,118 76,94', _L) + svgPoly('134,102 162,102 162,130', _L, 4) + svgArr(176, 56, 176, 94, _C))
        },
        {
          caption: '3. Толчок передней пяткой вверх в исходную стойку.',
          svg: makeStickSvg(svgBox(54, 94, 38, 38) + svgHead(142, 30, _L) + svgSeg(142, 40, 138, 80, _L, 4.2) + svgPoly('138,80 104,96 76,94') + svgPoly('138,80 150,106 154,130', _L))
        }
      ]
    },

    // === ДЛИННАЯ РЕЗИНКА-ПЕТЛЯ (long_band) ===
    long_band_row: {
      id: 'long_band_row',
      name: 'Тяга длинной резинки-петли к поясу',
      gear: ['long_band'],
      fallback: 'band_row',
      genderFocus: 'all',
      muscles: ['Широчайшие', 'Середина спины', 'Задние дельты'],
      tips: 'Зафиксируй резинку за стопы сидя или за опору, тяни локти вдоль корпуса.',
      kcalPerSet: 7.8,
      alternatives: ['band_row', 'alt_band_pull_apart', 'bent_over_row'],
      phases: [
        {
          caption: '1. Сидя с прямой спиной, резинка закинута за стопы, руки впереди.',
          svg: makeStickSvg(svgHead(92, 54) + svgSeg(92, 64, 92, 114, _B, 4) + svgSeg(92, 114, 176, 124, _B, 4) + svgSeg(92, 74, 136, 96, _L) + svgBand(136, 96, 176, 120))
        },
        {
          caption: '2. Потяни локти назад к поясу, сводя лопатки с паузой 1 сек.',
          svg: makeStickSvg(svgHead(92, 54, _L) + svgSeg(92, 64, 92, 114, _L, 4.2) + svgSeg(92, 114, 176, 124, _B, 4) + svgPoly('92,74 72,96 96,98', _L, 4) + svgBand(96, 98, 176, 120) + svgArr(134, 88, 92, 88, _C))
        },
        {
          caption: '3. Плавно верни руки вперёд, не округляя спину.',
          svg: makeStickSvg(svgHead(92, 54) + svgSeg(92, 64, 92, 114) + svgSeg(92, 114, 176, 124) + svgSeg(92, 74, 128, 94, _C) + svgBand(128, 94, 176, 120))
        }
      ]
    },
    long_band_chest_press: {
      id: 'long_band_chest_press',
      name: 'Жим длинной резинки от груди стоя',
      gear: ['long_band'],
      fallback: 'pushups',
      genderFocus: 'all',
      muscles: ['Грудные', 'Трицепсы', 'Передние дельты'],
      tips: 'Пропусти резинку за спиной на уровне лопаток, выжми руки вперёд без прогиба.',
      kcalPerSet: 7.6,
      alternatives: ['alt_band_chest_fly', 'floor_press', 'pushups'],
      phases: [
        {
          caption: '1. Резинка за спиной, кисти у груди, устойчивая стойка.',
          svg: makeStickSvg(svgHead(124, 32) + svgSeg(124, 42, 124, 84) + svgPoly('124,84 114,108 112,130') + svgPoly('124,84 138,108 140,130') + svgBand(116, 54, 146, 58) + svgPoly('124,52 114,62 146,58', _L))
        },
        {
          caption: '2. Мощно выжми обе руки вперёд на уровне груди.',
          svg: makeStickSvg(svgHead(124, 32, _L) + svgSeg(124, 42, 124, 84, _L) + svgPoly('124,84 114,108 112,130') + svgPoly('124,84 138,108 140,130') + svgSeg(124, 54, 182, 54, _L, 4.2) + svgBand(116, 54, 182, 54) + svgArr(144, 42, 180, 42, _C))
        },
        {
          caption: '3. Медленно верни кисти к груди, сохраняя натяжение.',
          svg: makeStickSvg(svgHead(124, 32) + svgSeg(124, 42, 124, 84) + svgPoly('124,84 114,108 112,130') + svgPoly('124,84 138,108 140,130') + svgBand(116, 54, 148, 58) + svgArr(180, 68, 144, 68, _L))
        }
      ]
    },
    long_band_deadlift: {
      id: 'long_band_deadlift',
      name: 'Становая тяга с длинной резинкой-петлёй',
      gear: ['long_band'],
      fallback: 'romanian_deadlift',
      genderFocus: 'all',
      muscles: ['Задняя поверхность бедра', 'Ягодичные', 'Спина'],
      tips: 'Встань на петлю двумя стопами, отводи таз назад с ровной спиной.',
      kcalPerSet: 9.4,
      alternatives: ['romanian_deadlift', 'alt_good_morning', 'glute_bridge'],
      phases: [
        {
          caption: '1. Стопы на резинке, наклон с прямой спиной, хват за края петли.',
          svg: makeStickSvg(svgHead(154, 54) + svgSeg(146, 62, 108, 82, _B, 4) + svgPoly('108,82 118,108 118,130') + svgSeg(142, 66, 138, 108) + svgBand(118, 130, 138, 108))
        },
        {
          caption: '2. Выпрямись вверх через пятки и ягодицы, преодолевая натяжение.',
          svg: makeStickSvg(svgHead(126, 30, _L) + svgSeg(126, 40, 126, 84, _L, 4.2) + svgSeg(126, 84, 122, 130) + svgSeg(126, 52, 132, 86, _L) + svgBand(122, 130, 132, 86) + svgArr(162, 74, 140, 40, _C))
        },
        {
          caption: '3. Плавно отведи таз назад в следующий повтор.',
          svg: makeStickSvg(svgHead(148, 50, _C) + svgSeg(140, 58, 108, 82) + svgPoly('108,82 118,108 118,130') + svgBand(118, 130, 136, 104))
        }
      ]
    },

    // === РОЛИК ДЛЯ ПРЕССА (ab_wheel) ===
    ab_wheel_rollout_knees: {
      id: 'ab_wheel_rollout_knees',
      name: 'Выкатывания с роликом для пресса (с колен)',
      gear: ['ab_wheel'],
      fallback: 'plank_ankle_taps',
      genderFocus: 'all',
      muscles: ['Прямая мышца живота', 'Кор', 'Плечи', 'Широчайшие'],
      tips: 'Подкрути таз и не прогибай поясницу! Выкатывайся только на комфортную глубину.',
      kcalPerSet: 8.8,
      alternatives: ['ab_wheel_short_hold', 'alt_dead_bug', 'plank_ankle_taps'],
      phases: [
        {
          caption: '1. Стойка на коленях, руки держат ролик строго под плечами.',
          svg: makeStickSvg(svgHead(136, 56) + svgSeg(128, 66, 98, 104, _B, 4) + svgSeg(98, 104, 76, 128) + svgSeg(126, 70, 138, 118, _L) + `<circle cx="138" cy="124" r="7" fill="none" stroke="${_C}" stroke-width="3.2"/>`)
        },
        {
          caption: '2. Плавно выкати ролик вперёд, держа пресс жёстким без прогиба в пояснице.',
          svg: makeStickSvg(svgHead(168, 86, _L) + svgSeg(158, 92, 96, 112, _L, 4.2) + svgSeg(96, 112, 74, 128) + svgSeg(154, 94, 198, 118, _L, 4) + `<circle cx="202" cy="124" r="7" fill="none" stroke="${_C}" stroke-width="3.2"/>` + svgArr(144, 114, 194, 114, _C))
        },
        {
          caption: '3. Силой пресса подтяни ролик обратно к коленям.',
          svg: makeStickSvg(svgHead(140, 62, _C) + svgSeg(132, 72, 98, 106) + svgSeg(98, 106, 76, 128) + svgSeg(130, 74, 148, 118, _C) + `<circle cx="148" cy="124" r="7" fill="none" stroke="${_C}" stroke-width="3.2"/>` + svgArr(192, 110, 150, 110, _L))
        }
      ]
    },
    ab_wheel_short_hold: {
      id: 'ab_wheel_short_hold',
      name: 'Короткие прокаты с роликом и паузой 2 сек',
      gear: ['ab_wheel'],
      fallback: 'alt_dead_bug',
      genderFocus: 'all',
      muscles: ['Пресс', 'Кор', 'Стабилизаторы'],
      tips: 'Меньше амплитуда, больше контроля — задержись на 2 сек в напряжении.',
      kcalPerSet: 8.0,
      alternatives: ['ab_wheel_rollout_knees', 'alt_dead_bug', 'fitball_plank'],
      phases: [
        {
          caption: '1. Исходное положение на коленях, ролик рядом.',
          svg: makeStickSvg(svgHead(132, 58) + svgSeg(124, 68, 96, 104) + svgSeg(96, 104, 76, 128) + svgSeg(122, 72, 134, 118) + `<circle cx="134" cy="124" r="7" fill="none" stroke="${_C}" stroke-width="3.2"/>`)
        },
        {
          caption: '2. Выкатись на половину длины и замри на 2 секунды.',
          svg: makeStickSvg(svgHead(154, 74, _L) + svgSeg(146, 82, 96, 110, _L, 4.2) + svgSeg(96, 110, 76, 128) + svgSeg(142, 84, 172, 118, _L, 4) + `<circle cx="174" cy="124" r="7" fill="none" stroke="${_C}" stroke-width="3.2"/>`)
        },
        {
          caption: '3. Мягко вернись обратно, удерживая таз подкрученным.',
          svg: makeStickSvg(svgHead(136, 60, _C) + svgSeg(128, 70, 96, 106) + svgSeg(96, 106, 76, 128) + svgSeg(126, 74, 140, 118, _C) + `<circle cx="140" cy="124" r="7" fill="none" stroke="${_C}" stroke-width="3.2"/>`)
        }
      ]
    },
    ab_wheel_diagonal: {
      id: 'ab_wheel_diagonal',
      name: 'Диагональные выкатывания с роликом (на косые)',
      gear: ['ab_wheel'],
      fallback: 'bicycle_crunches',
      genderFocus: 'all',
      muscles: ['Косые мышцы живота', 'Кор', 'Плечи'],
      tips: 'Чередуй выкатывание чуть вправо и чуть влево, сохраняя ровную поясницу.',
      kcalPerSet: 8.6,
      alternatives: ['alt_russian_twist', 'alt_heel_touches', 'ab_wheel_rollout_knees'],
      phases: [
        {
          caption: '1. Старт с колен строго по центру.',
          svg: makeStickSvg(svgHead(130, 56) + svgSeg(126, 66, 100, 106) + svgSeg(100, 106, 80, 128) + svgSeg(124, 70, 136, 118) + `<circle cx="136" cy="124" r="7" fill="none" stroke="${_C}" stroke-width="3.2"/>`)
        },
        {
          caption: '2. Выкати ролик по диагонали вправо на комфортную длину.',
          svg: makeStickSvg(svgHead(158, 82, _L) + svgSeg(148, 90, 98, 112, _L, 4.2) + svgSeg(98, 112, 76, 128) + svgSeg(144, 92, 188, 116, _L, 4) + `<circle cx="192" cy="122" r="7" fill="none" stroke="${_C}" stroke-width="3.2"/>` + svgArr(144, 106, 186, 102, _C))
        },
        {
          caption: '3. Вернись в центр и выполни прокат в противоположную диагональ.',
          svg: makeStickSvg(svgHead(156, 84, _C) + svgSeg(146, 92, 98, 112, _C, 4.2) + svgSeg(98, 112, 76, 128) + svgSeg(142, 94, 184, 122, _C, 4) + `<circle cx="188" cy="126" r="7" fill="none" stroke="${_L}" stroke-width="3.2"/>`)
        }
      ]
    },

    // === ФИТБОЛ (fitball) ===
    fitball_hamstring_curl: {
      id: 'fitball_hamstring_curl',
      name: 'Сгибание ног лёжа на фитболе',
      gear: ['fitball'],
      fallback: 'glute_bridge',
      genderFocus: 'all',
      muscles: ['Задняя поверхность бедра', 'Ягодичные', 'Кор'],
      tips: 'Пятки на мяче, подними таз в прямую линию и подкатывай мяч к себе.',
      kcalPerSet: 8.6,
      alternatives: ['glute_bridge', 'alt_single_leg_glute_bridge', 'alt_march_glute_bridge'],
      phases: [
        {
          caption: '1. Лёжа на спине, прямые ноги пятками на фитболе, таз приподнят.',
          svg: makeStickSvg(`<circle cx="176" cy="108" r="22" fill="none" stroke="${_M}" stroke-width="3"/>` + svgHead(66, 118) + svgSeg(76, 120, 122, 104, _B, 4) + svgSeg(122, 104, 174, 88, _B, 4))
        },
        {
          caption: '2. Согни колени и подкати фитбол к ягодицам, удерживая таз высоко.',
          svg: makeStickSvg(`<circle cx="148" cy="108" r="22" fill="none" stroke="${_C}" stroke-width="3"/>` + svgHead(66, 118, _L) + svgSeg(76, 118, 118, 88, _L, 4.2) + svgPoly('118,88 136,74 148,88', _L, 4.2) + svgArr(174, 78, 146, 78, _C))
        },
        {
          caption: '3. Плавно откати мяч обратно в прямую линию корпуса.',
          svg: makeStickSvg(`<circle cx="172" cy="108" r="22" fill="none" stroke="${_M}" stroke-width="3"/>` + svgHead(66, 118) + svgSeg(76, 120, 120, 102) + svgSeg(120, 102, 172, 88, _C))
        }
      ]
    },
    fitball_crunch: {
      id: 'fitball_crunch',
      name: 'Скручивания на пресс на фитболе',
      gear: ['fitball'],
      fallback: 'alt_dead_bug',
      genderFocus: 'all',
      muscles: ['Прямая мышца живота', 'Кор'],
      tips: 'Поясница лежит на мяче, поднимай плечи плавно на выдохе без рывка шеей.',
      kcalPerSet: 6.4,
      alternatives: ['bicycle_crunches', 'alt_dead_bug', 'alt_heel_touches'],
      phases: [
        {
          caption: '1. Лёжа поясницей на фитболе, стопы уверенно на полу.',
          svg: makeStickSvg(`<circle cx="116" cy="108" r="22" fill="none" stroke="${_M}" stroke-width="3"/>` + svgHead(82, 88) + svgSeg(92, 90, 134, 92, _B, 4) + svgPoly('134,92 162,96 168,130'))
        },
        {
          caption: '2. Плавно скрутись вверх за счёт пресса, подбородок не прижимай к груди.',
          svg: makeStickSvg(`<circle cx="116" cy="108" r="22" fill="none" stroke="${_C}" stroke-width="3"/>` + svgHead(102, 62, _L) + svgSeg(108, 72, 134, 92, _L, 4.2) + svgPoly('134,92 162,96 168,130') + svgArr(82, 84, 104, 62, _C))
        },
        {
          caption: '3. Мягко опустись обратно, сохраняя напряжение в животе.',
          svg: makeStickSvg(`<circle cx="116" cy="108" r="22" fill="none" stroke="${_M}" stroke-width="3"/>` + svgHead(84, 86) + svgSeg(94, 88, 134, 92, _C) + svgPoly('134,92 162,96 168,130'))
        }
      ]
    },
    fitball_plank: {
      id: 'fitball_plank',
      name: 'Планка с предплечьями на фитболе',
      gear: ['fitball'],
      fallback: 'plank_ankle_taps',
      genderFocus: 'all',
      muscles: ['Пресс', 'Кор', 'Стабилизаторы', 'Плечи'],
      tips: 'Опирайся предплечьями в мяч (не ладонями), держи тело прямой линией.',
      isTimed: true,
      workSecByLevel: { beginner: 25, experienced: 35, expert: 50 },
      kcalPerMin: 5.8,
      alternatives: ['plank_ankle_taps', 'alt_dead_bug', 'alt_side_plank'],
      phases: [
        {
          caption: '1. Предплечья на фитболе, стопы широко для устойчивости.',
          svg: makeStickSvg(`<circle cx="168" cy="108" r="22" fill="none" stroke="${_M}" stroke-width="3"/>` + svgHead(162, 68) + svgSeg(152, 74, 72, 124, _B, 4) + svgPoly('150,78 164,88 176,88', _L, 3.8))
        },
        {
          caption: '2. Зафиксируй жёсткую прямую линию от макушки до пяток.',
          svg: makeStickSvg(`<circle cx="168" cy="108" r="22" fill="none" stroke="${_C}" stroke-width="3"/>` + svgHead(162, 66, _L) + svgSeg(152, 72, 72, 124, _L, 4.4) + svgPoly('150,76 164,88 176,88', _L, 4))
        },
        {
          caption: '3. Спокойно дыши, не давай тазу проваливаться вниз.',
          svg: makeStickSvg(`<circle cx="168" cy="108" r="22" fill="none" stroke="${_L}" stroke-width="3"/>` + svgHead(162, 66, _C) + svgSeg(152, 72, 72, 124, _L, 4.4) + svgArr(116, 118, 116, 88, _L))
        }
      ]
    }
  };

  Object.keys(NEW_GEAR_EXERCISES).forEach((id) => {
    const raw = NEW_GEAR_EXERCISES[id];
    EXERCISES[id] = {
      ...raw,
      youtubeUrl: youtubeSearchUrl(raw.name + ' техника выполнения')
    };
  });

  // Теги ограничений/противопоказаний (какие упражнения ИСКЛЮЧАТЬ при выбранном ограничении)
  const CONTRA_RULES = {
    no_back_pain: [
      'romanian_deadlift', 'alt_single_leg_rdl', 'alt_good_morning', 'bent_over_row',
      'alt_single_arm_row', 'alt_renegade_row', 'alt_bent_over_rear_delt', 'kb_swing',
      'kb_row', 'long_band_deadlift', 'ab_wheel_rollout_knees', 'ab_wheel_short_hold',
      'ab_wheel_diagonal', 'hanging_leg_raises', 'bicycle_crunches', 'alt_russian_twist',
      'jump_rope_intervals', 'alt_high_knees', 'alt_mountain_climbers', 'alt_skater_jumps'
    ],
    no_knees: [
      'goblet_squat', 'kb_goblet_squat', 'sumo_squat_glutes', 'bodyweight_squat',
      'alt_bulgarian_split_squat', 'bench_split_squat', 'bench_step_up', 'alt_step_up_chair',
      'alt_pulse_squat', 'alt_curtsy_lunge', 'lunges_dumbbells', 'reverse_lunges_bw',
      'alt_walking_lunges', 'alt_side_lunges', 'alt_split_squat_iso', 'alt_cossack_squat',
      'jump_rope_intervals', 'jumping_jacks', 'alt_high_knees', 'alt_skater_jumps', 'alt_fast_feet'
    ],
    no_cardio_jumps: [
      'jump_rope_intervals', 'jumping_jacks', 'alt_high_knees', 'alt_mountain_climbers',
      'alt_skater_jumps', 'alt_fast_feet', 'kb_swing'
    ],
    no_wrists: [
      'pushups', 'diamond_pushups', 'pike_pushups', 'alt_decline_pushups', 'alt_incline_pushups',
      'alt_tempo_knee_pushups', 'alt_close_pushup_knees', 'alt_renegade_row', 'alt_handstand_wall_hold',
      'alt_shoulder_taps_plank', 'chair_tricep_dips', 'alt_floor_tricep_dips', 'alt_mountain_climbers',
      'bench_pushups', 'ab_wheel_rollout_knees', 'ab_wheel_short_hold', 'ab_wheel_diagonal'
    ],
    no_shoulders: [
      'overhead_press', 'alt_arnold_press', 'alt_band_shoulder_press', 'pike_pushups',
      'alt_handstand_wall_hold', 'lateral_raises', 'alt_front_raises', 'alt_scaption_raises',
      'pullups_standard', 'alt_decline_pushups', 'diamond_pushups', 'kb_swing',
      'ab_wheel_rollout_knees', 'ab_wheel_diagonal'
    ],
    no_neck: [
      'neck_isometric_holds', 'neck_flexion_extension_lying', 'alt_neck_towel_resistance',
      'alt_neck_side_raises_lying', 'alt_neck_rotation_lying', 'trapezoid_shrugs',
      'alt_band_shrugs', 'alt_farmers_walk', 'bicycle_crunches'
    ]
  };

  Object.keys(CONTRA_RULES).forEach((tag) => {
    CONTRA_RULES[tag].forEach((exId) => {
      if (EXERCISES[exId]) {
        if (!Array.isArray(EXERCISES[exId].contraTags)) EXERCISES[exId].contraTags = [];
        if (!EXERCISES[exId].contraTags.includes(tag)) EXERCISES[exId].contraTags.push(tag);
      }
    });
  });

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
      { id: 'alt_neck_side_raises_lying', name: 'Боковые подъёмы головы лёжа на боку', gear: ['bodyweight'], muscles: ['Боковые мышцы шеи'], tips: 'Медленно тяни ухо к плечу без рывков и боли — выполняй норму повторений на каждую сторону.' },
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

  // Уникальные 3-фазные SVG-схемы для всех 66 упражнений-замен (alt_*)
  const ALT_EXERCISE_PHASES = {
    // === НОГИ И ЯГОДИЦЫ (20) ===
    alt_bulgarian_split_squat: altPh(
      '1. Задняя стопа на опоре, передняя нога уверенно впереди, корпус ровный.',
      svgBox(54, 96, 36, 36) + svgHead(142, 34) + svgSeg(142, 44, 138, 82) + svgPoly('138,82 104,96 74,95', _B) + svgPoly('138,82 150,106 154,130', _B) + svgDb(128, 76) + svgDb(148, 76),
      '2. Опускаемся вертикально вниз: колено передней ноги 90°, таз низко.',
      svgBox(54, 96, 36, 36) + svgHead(140, 56) + svgSeg(140, 66, 134, 102) + svgPoly('134,102 108,120 76,95', _L) + svgPoly('134,102 162,102 162,130', _L) + svgDb(124, 96) + svgDb(144, 96) + svgArr(140, 38, 140, 50),
      '3. Толчок пяткой передней ноги вверх и плавный возврат в исходную стойку.',
      svgBox(54, 96, 36, 36) + svgHead(142, 30, _L) + svgSeg(142, 40, 138, 80, _L, 4.2) + svgPoly('138,80 104,96 74,95', _B) + svgPoly('138,80 150,105 154,130', _L) + svgDb(128, 74) + svgDb(148, 74) + svgArr(176, 86, 176, 48, _L)
    ),
    alt_wall_sit_hold: altPh(
      '1. Встань спиной к стене, стопы на ширине плеч в одном шаге вперёд.',
      svgWall(92) + svgHead(106, 32) + svgSeg(104, 42, 104, 82) + svgPoly('104,82 126,108 130,130', _B) + svgSeg(104, 54, 126, 70, _B),
      '2. Скользи вниз до угла 90° в коленях, поясница плотно прижата к стене.',
      svgWall(92) + svgHead(106, 56, _L) + svgSeg(102, 66, 102, 98, _L, 4.2) + svgPoly('102,98 144,98 144,130', _L, 4.2) + svgArr(120, 74, 120, 92, _C),
      '3. Держи статику без опоры руками на бёдра, дыши ровно до конца таймера.',
      svgWall(92) + svgHead(106, 56, _L) + svgSeg(102, 66, 102, 98, _L, 4.2) + svgPoly('102,98 144,98 144,130', _C, 4.2) + svgSeg(102, 74, 134, 78, _L) + svgArr(160, 104, 160, 88, _L)
    ),
    alt_curtsy_lunge: altPh(
      '1. Стопы на ширине таза, корпус прямой, гантели или руки у груди.',
      svgHead(130, 32) + svgSeg(130, 42, 130, 82) + svgPoly('130,82 118,108 116,130') + svgPoly('130,82 142,108 144,130') + svgDb(122, 64) + svgDb(138, 64),
      '2. Шаг задней ногой по диагонали назад за опорную, опускаем колено к полу.',
      svgHead(128, 52) + svgSeg(128, 62, 124, 98) + svgPoly('124,98 156,104 156,130', _L, 4) + svgPoly('124,98 96,120 78,128', _C, 3.6) + svgDb(118, 80) + svgDb(136, 80) + svgArr(110, 118, 84, 126),
      '3. Выжимаем себя вверх через ягодицу передней ноги и меняем сторону.',
      svgHead(130, 30, _L) + svgSeg(130, 40, 130, 80, _L, 4.2) + svgPoly('130,80 118,108 116,130', _L) + svgPoly('130,80 142,108 144,130', _B) + svgDb(122, 62) + svgDb(138, 62)
    ),
    alt_frog_pump: altPh(
      '1. Лёжа на спине, стопы сведены вместе, колени широко разведены в стороны.',
      svgHead(72, 116) + svgSeg(82, 120, 132, 124, _B, 4) + svgPoly('132,124 166,102 184,128', _B) + svgPoly('132,124 156,110 184,128', _M, 3) + svgDb(130, 112),
      '2. Поднимай таз вверх за счёт сжатия ягодиц, поясница не перегибается.',
      svgHead(72, 116) + svgSeg(82, 118, 132, 92, _L, 4.4) + svgPoly('132,92 164,96 184,128', _L, 4) + svgDb(132, 82) + svgArr(132, 116, 132, 96, _C),
      '3. Пауза 1 сек в верхней точке с максимальным напряжением и плавно вниз.',
      svgHead(72, 116) + svgSeg(82, 118, 132, 88, _C, 4.4) + svgPoly('132,88 164,94 184,128', _L, 4) + svgDb(132, 78) + svgArr(132, 84, 132, 114, _L)
    ),
    alt_step_up_chair: altPh(
      '1. Встань перед устойчивой опорой, одна стопа полностью стоит на ступеньке.',
      svgBox(142, 96, 56, 36) + svgHead(104, 34) + svgSeg(104, 44, 108, 84) + svgPoly('108,84 134,88 156,95', _L) + svgPoly('108,84 100,108 98,130'),
      '2. Толкнись опорной пяткой и вынеси корпус вверх, не отпрыгивая задней ногой.',
      svgBox(142, 96, 56, 36) + svgHead(162, 18, _L) + svgSeg(162, 28, 162, 64, _L, 4.2) + svgSeg(162, 64, 162, 95, _L, 4.2) + svgPoly('162,64 136,80 128,96', _B) + svgArr(122, 60, 148, 30, _C),
      '3. Подконтрольно опустись обратно на пол и повтори с той же или другой ноги.',
      svgBox(142, 96, 56, 36) + svgHead(116, 32) + svgSeg(116, 42, 118, 82) + svgPoly('118,82 142,88 158,95') + svgPoly('118,82 104,108 100,130', _L) + svgArr(150, 32, 122, 58, _L)
    ),
    alt_pulse_squat: altPh(
      '1. Сядь в нижнюю треть приседа, спина прямая, руки выведены вперёд.',
      svgHead(122, 60) + svgSeg(122, 70, 110, 102) + svgSeg(118, 76, 152, 76, _B) + svgPoly('110,102 144,102 148,130', _B),
      '2. Короткое пружинящее движение вверх на 10–15 см без полного выпрямления.',
      svgHead(124, 52, _L) + svgSeg(124, 62, 112, 94, _L, 4.2) + svgSeg(120, 68, 154, 68, _L) + svgPoly('112,94 144,98 148,130', _L, 4) + svgArr(176, 98, 176, 76, _L),
      '3. Снова опустись вниз, удерживая постоянное напряжение в бёдрах и ягодицах.',
      svgHead(122, 62, _C) + svgSeg(122, 72, 110, 104, _C, 4.2) + svgSeg(118, 78, 152, 78, _C) + svgPoly('110,104 144,104 148,130', _C, 4) + svgArr(176, 76, 176, 100, _C)
    ),
    alt_single_leg_rdl: altPh(
      '1. Стойка ровно на опорной ноге, гантели у бедра, плечи расправлены.',
      svgHead(130, 30) + svgSeg(130, 40, 130, 80) + svgSeg(130, 80, 130, 130) + svgSeg(130, 80, 122, 128, _M, 3) + svgSeg(130, 50, 130, 84) + svgDb(130, 88),
      '2. Наклон корпуса вперёд, свободная нога уходит назад в одну линию со спиной.',
      svgHead(174, 70, _L) + svgSeg(164, 74, 126, 78, _L, 4.2) + svgSeg(126, 78, 76, 76, _L, 3.8) + svgSeg(126, 78, 128, 130, _B, 4) + svgSeg(156, 76, 154, 110) + svgDb(154, 114),
      '3. Сжимая ягодицу опорной ноги, плавно вернись в вертикальную стойку.',
      svgHead(130, 28, _L) + svgSeg(130, 38, 130, 78, _L, 4.2) + svgSeg(130, 78, 130, 130, _L) + svgSeg(130, 78, 122, 126, _M, 3) + svgDb(130, 86) + svgArr(162, 70, 138, 42, _L)
    ),
    alt_good_morning: altPh(
      '1. Стойка ровно, гриф на плечах или руки за головой, колени чуть мягкие.',
      svgHead(130, 30) + svgSeg(116, 40, 144, 40, _C, 4) + svgSeg(130, 40, 130, 82) + svgPoly('130,82 122,106 122,130') + svgPoly('130,82 138,106 138,130'),
      '2. Отведи таз назад и наклони ровный корпус почти параллельно полу.',
      svgHead(170, 68, _L) + svgSeg(160, 72, 112, 82, _L, 4.4) + svgDb(156, 62, 16, 6) + svgPoly('112,82 122,106 122,130', _B) + svgArr(104, 82, 82, 82, _C),
      '3. Мощным усилием задней поверхности бедра и ягодиц вернись вверх.',
      svgHead(130, 28, _L) + svgSeg(116, 38, 144, 38, _C, 4) + svgSeg(130, 38, 130, 82, _L, 4.2) + svgPoly('130,82 122,106 122,130', _L) + svgArr(164, 66, 138, 38, _L)
    ),
    alt_single_leg_glute_bridge: altPh(
      '1. Лёжа на спине, одна стопа на полу, вторая нога выпрямлена вверх.',
      svgHead(68, 116) + svgSeg(78, 120, 130, 124) + svgPoly('130,124 158,102 172,130') + svgSeg(130, 124, 152, 66, _L, 3.6),
      '2. Поднимай таз вверх за счёт опорной ноги, не перекашивая корпус.',
      svgHead(68, 116) + svgSeg(78, 118, 132, 88, _L, 4.4) + svgPoly('132,88 158,92 172,130', _L, 4) + svgSeg(132, 88, 152, 34, _C, 3.8) + svgArr(120, 112, 120, 92, _C),
      '3. Плавная фиксация наверху, затем опускание и смена опорной ноги.',
      svgHead(68, 116) + svgSeg(78, 120, 130, 108, _B, 4) + svgPoly('130,108 158,98 172,130') + svgSeg(130, 108, 152, 56, _L, 3.4) + svgArr(120, 90, 120, 112, _L)
    ),
    alt_march_glute_bridge: altPh(
      '1. Удерживай высокий ягодичный мостик, корпус и бёдра в одну прямую линию.',
      svgHead(68, 116) + svgSeg(78, 118, 132, 92, _L, 4.2) + svgPoly('132,92 162,92 168,130') + svgPoly('132,92 158,96 164,130', _M, 3),
      '2. Не опуская таз, подтяни правое колено к груди на 1 секунду.',
      svgHead(68, 116) + svgSeg(78, 118, 132, 90, _L, 4.2) + svgPoly('132,90 162,92 168,130', _B) + svgPoly('132,90 120,62 140,70', _C, 4),
      '3. Поставь стопу на место и аналогично подними левое колено.',
      svgHead(68, 116) + svgSeg(78, 118, 132, 90, _L, 4.2) + svgPoly('132,90 162,92 168,130', _M, 3) + svgPoly('132,90 116,58 136,68', _L, 4) + svgArr(144, 116, 126, 76, _L)
    ),
    alt_hip_thrust_sofa: altPh(
      '1. Лопатки упираются в край дивана/стула, вес на тазу, стопы под коленями.',
      svgBox(46, 86, 46, 46) + svgHead(78, 76) + svgSeg(88, 86, 132, 112) + svgPoly('132,112 164,96 172,130') + svgDb(128, 102, 18, 8),
      '2. Мощный подъём таза вверх до прямой линии от плеч до коленей.',
      svgBox(46, 86, 46, 46) + svgHead(78, 74, _L) + svgSeg(88, 84, 134, 84, _L, 4.4) + svgPoly('134,84 166,84 170,130', _L, 4) + svgDb(132, 74, 18, 8) + svgArr(134, 110, 134, 88, _C),
      '3. Пиковое сжатие ягодиц на 1 секунду и плавное опускание вниз.',
      svgBox(46, 86, 46, 46) + svgHead(78, 74) + svgSeg(88, 84, 134, 88, _C, 4.2) + svgPoly('134,88 166,86 170,130', _B) + svgDb(132, 78, 18, 8) + svgArr(134, 84, 134, 108, _L)
    ),
    alt_banded_bridge_abduction: altPh(
      '1. Мостик на полу с фитнес-резинкой выше коленей, корпус прямой.',
      svgHead(68, 116) + svgSeg(78, 118, 132, 92) + svgPoly('132,92 162,92 168,130') + svgBand(152, 88, 168, 96),
      '2. В верхней точке разведи колени в стороны против сопротивления резинки.',
      svgHead(68, 116) + svgSeg(78, 118, 132, 90, _L, 4.2) + svgPoly('132,90 156,78 166,130', _L) + svgPoly('132,90 174,98 172,130', _L) + svgBand(156, 78, 174, 98),
      '3. Верни колени к центру и подконтрольно опусти таз на пол.',
      svgHead(68, 116) + svgSeg(78, 120, 132, 120) + svgPoly('132,120 162,98 168,130') + svgBand(154, 94, 168, 100) + svgArr(132, 94, 132, 116, _L)
    ),
    alt_walking_lunges: altPh(
      '1. Исходная стойка, шаг вперёд с прямой спиной, гантели вдоль корпуса.',
      svgHead(112, 32) + svgSeg(112, 42, 112, 82) + svgPoly('112,82 140,104 148,130') + svgPoly('112,82 96,108 92,130') + svgDb(104, 76) + svgDb(120, 76),
      '2. Опустись в глубокий выпад: оба колена ~90°, заднее близко к полу.',
      svgHead(128, 54, _L) + svgSeg(128, 64, 128, 100, _L, 4.2) + svgPoly('128,100 162,100 162,130', _L, 4) + svgPoly('128,100 96,120 82,130', _B) + svgDb(118, 92) + svgDb(138, 92),
      '3. Протолкнись передней пяткой вперёд и сразу переходи к следующему шагу.',
      svgHead(162, 30, _L) + svgSeg(162, 40, 162, 80, _L) + svgPoly('162,80 184,104 188,130', _L) + svgPoly('162,80 138,106 132,130') + svgArr(120, 46, 152, 46, _C)
    ),
    alt_side_lunges: altPh(
      '1. Стойка ровно, стопы вместе, корпус прямой.',
      svgHead(130, 30) + svgSeg(130, 40, 130, 82) + svgSeg(130, 82, 124, 130) + svgSeg(130, 82, 136, 130) + svgDb(122, 62) + svgDb(138, 62),
      '2. Широкий шаг в сторону: опорное колено сгибается, таз назад, вторая нога прямая.',
      svgHead(164, 52, _L) + svgSeg(164, 62, 162, 98, _L, 4.2) + svgPoly('162,98 184,104 188,130', _L, 4) + svgSeg(162, 98, 94, 130, _B, 3.8) + svgDb(158, 82),
      '3. Толчок опорной ногой обратно в центр, затем повтори в другую сторону.',
      svgHead(130, 30) + svgSeg(130, 40, 130, 82, _L) + svgSeg(130, 82, 124, 130) + svgSeg(130, 82, 136, 130) + svgArr(158, 62, 138, 42, _L)
    ),
    alt_split_squat_iso: altPh(
      '1. Широкая стойка разножкой, спина прямая, взгляд вперёд.',
      svgHead(130, 34) + svgSeg(130, 44, 130, 84) + svgPoly('130,84 156,104 160,130') + svgPoly('130,84 104,106 96,130'),
      '2. Опустись вниз и зафиксируй паузу 2 секунды, не касаясь коленом пола.',
      svgHead(130, 56, _C) + svgSeg(130, 66, 130, 102, _C, 4.2) + svgPoly('130,102 162,102 162,130', _L, 4) + svgPoly('130,102 98,120 84,130', _L, 4) + svgArr(176, 86, 176, 104, _C),
      '3. После паузы уверенно поднимись вверх в исходное положение.',
      svgHead(130, 32, _L) + svgSeg(130, 42, 130, 82, _L, 4.2) + svgPoly('130,82 156,102 160,130', _L) + svgPoly('130,82 104,104 96,130') + svgArr(176, 102, 176, 62, _L)
    ),
    alt_cossack_squat: altPh(
      '1. Широкая постановка стоп, носки слегка в стороны, руки перед собой.',
      svgHead(130, 38) + svgSeg(130, 48, 130, 86) + svgSeg(130, 86, 86, 130) + svgSeg(130, 86, 174, 130) + svgSeg(130, 58, 152, 62),
      '2. Глубокий перекат на правую ногу: пятка прижата, левая нога прямая.',
      svgHead(162, 66, _L) + svgSeg(162, 76, 166, 108, _L, 4.2) + svgPoly('166,108 186,108 186,130', _L, 4) + svgSeg(166, 108, 86, 128, _B, 3.8) + svgSeg(162, 82, 140, 82),
      '3. Плавно перенеси вес на левую ногу, удерживая корпус максимально ровно.',
      svgHead(98, 66, _C) + svgSeg(98, 76, 94, 108, _C, 4.2) + svgPoly('94,108 74,108 74,130', _C, 4) + svgSeg(94, 108, 174, 128, _B, 3.8) + svgArr(148, 72, 112, 72, _C)
    ),
    alt_fire_hydrant: altPh(
      '1. Упор на четвереньках: ладони под плечами, колени под тазом.',
      svgHead(166, 66) + svgSeg(156, 72, 104, 78) + svgSeg(154, 74, 154, 130) + svgPoly('104,78 104,116 86,130'),
      '2. Отведи согнутую ногу в сторону до параллели с полом, таз не заваливай.',
      svgHead(166, 66) + svgSeg(156, 72, 104, 78, _L, 4.2) + svgSeg(154, 74, 154, 130) + svgPoly('104,78 86,74 78,94', _L, 4) + svgArr(98, 108, 82, 74, _C),
      '3. Задержка 1 секунда наверху и медленный возврат колена к полу.',
      svgHead(166, 66) + svgSeg(156, 72, 104, 78) + svgSeg(154, 74, 154, 130) + svgPoly('104,78 96,102 84,118', _C, 3.8) + svgArr(82, 76, 98, 108, _L)
    ),
    alt_straight_leg_kickback: altPh(
      '1. Стоя в лёгком наклоне с опорой руками, рабочая нога отведена чуть назад.',
      svgBox(164, 78, 30, 54) + svgHead(152, 42) + svgSeg(144, 52, 114, 82) + svgSeg(142, 56, 166, 78) + svgSeg(114, 82, 116, 130) + svgSeg(114, 82, 102, 128, _M, 3),
      '2. Плавный мах прямой ногой назад и вверх за счёт ягодицы, поясница ровная.',
      svgBox(164, 78, 30, 54) + svgHead(152, 42) + svgSeg(144, 52, 114, 82, _L, 4) + svgSeg(142, 56, 166, 78) + svgSeg(114, 82, 116, 130) + svgSeg(114, 82, 62, 66, _L, 4.2) + svgArr(92, 116, 64, 70, _C),
      '3. Пауза 1 сек в пике сжатия и подконтрольное опускание ноги вниз.',
      svgBox(164, 78, 30, 54) + svgHead(152, 42) + svgSeg(144, 52, 114, 82) + svgSeg(142, 56, 166, 78) + svgSeg(114, 82, 116, 130) + svgSeg(114, 82, 86, 114, _C, 3.6)
    ),
    alt_clamshell: altPh(
      '1. Лёжа на боку, колени согнуты, стопы прижаты, резинка выше коленей.',
      svgHead(72, 108) + svgSeg(82, 110, 132, 112, _B, 4) + svgPoly('132,112 162,108 152,130') + svgBand(156, 104, 164, 110),
      '2. Не разъединяя стопы, плавно раскрой верхнее колено вверх.',
      svgHead(72, 108) + svgSeg(82, 110, 132, 112, _B, 4) + svgPoly('132,112 162,114 152,130', _M, 3) + svgPoly('132,112 152,78 152,130', _L, 4.2) + svgBand(156, 108, 152, 82) + svgArr(162, 106, 154, 80, _C),
      '3. Задержка 1 сек вверху, затем плавно закрой колено обратно.',
      svgHead(72, 108) + svgSeg(82, 110, 132, 112) + svgPoly('132,112 160,104 152,130', _C, 3.8) + svgArr(152, 82, 162, 108, _L)
    ),
    alt_monster_walk: altPh(
      '1. Полуприсед с фитнес-резинкой на коленях, спина прямая.',
      svgHead(122, 48) + svgSeg(122, 58, 114, 92) + svgPoly('114,92 106,112 102,130') + svgPoly('114,92 128,112 132,130') + svgBand(106, 112, 128, 112),
      '2. Приставной шаг в сторону, сохраняя постоянное натяжение резинки.',
      svgHead(136, 48, _L) + svgSeg(136, 58, 128, 92, _L, 4) + svgPoly('128,92 102,112 96,130', _B) + svgPoly('128,92 164,112 168,130', _L, 4) + svgBand(102, 112, 164, 112) + svgArr(134, 102, 162, 102, _C),
      '3. Плавно подставь вторую ногу, не сводя колени внутрь.',
      svgHead(154, 48) + svgSeg(154, 58, 148, 92) + svgPoly('148,92 136,112 132,130', _L) + svgPoly('148,92 164,112 168,130') + svgBand(136, 112, 164, 112)
    ),

    // === ГРУДЬ, ТРИЦЕПС И ПЛЕЧИ (14) ===
    alt_close_grip_floor_press: altPh(
      '1. Лёжа на спине, гантели или гриф узким хватом над грудью, локти у корпуса.',
      svgHead(70, 116) + svgSeg(80, 120, 134, 122, _B, 4) + svgPoly('134,122 162,102 174,130') + svgPoly('98,120 98,100 104,88', _L) + svgDb(104, 86, 16, 6),
      '2. Мощный жим строго вверх над грудью до почти прямых рук.',
      svgHead(70, 116) + svgSeg(80, 120, 134, 122, _B, 4) + svgPoly('134,122 162,102 174,130') + svgSeg(98, 120, 100, 62, _L, 4.2) + svgDb(100, 58, 16, 6) + svgArr(118, 96, 118, 60, _C),
      '3. Медленно опускай руки вдоль корпуса до лёгкого касания локтями пола.',
      svgHead(70, 116) + svgSeg(80, 120, 134, 122) + svgPoly('134,122 162,102 174,130') + svgPoly('98,120 90,124 98,96', _C) + svgDb(98, 94, 16, 6)
    ),
    alt_decline_pushups: altPh(
      '1. Носки на диване или стуле, ладони под плечами, тело в прямую линию.',
      svgBox(46, 86, 38, 46) + svgSeg(74, 86, 168, 72, _B, 4) + svgHead(182, 66) + svgSeg(164, 74, 164, 130, _B),
      '2. Опускайся грудью к полу, локти под углом ~45°, поясница не провисает.',
      svgBox(46, 86, 38, 46) + svgSeg(74, 86, 166, 112, _L, 4.2) + svgHead(180, 108) + svgPoly('162,110 148,118 164,130', _L) + svgArr(186, 76, 186, 104, _C),
      '3. Выжми себя обратно в верхнюю точку с акцентом на верх грудных.',
      svgBox(46, 86, 38, 46) + svgSeg(74, 86, 168, 70, _L, 4.2) + svgHead(182, 64, _L) + svgSeg(164, 72, 164, 130, _L) + svgArr(186, 106, 186, 72, _L)
    ),
    alt_svend_press: altPh(
      '1. Стоя ровно, ладонями сильно сжимаешь диск или гантель прямо перед грудью.',
      svgHead(130, 30) + svgSeg(130, 40, 130, 84) + svgSeg(130, 84, 122, 130) + svgSeg(130, 84, 138, 130) + svgPoly('130,54 142,60 150,56', _L) + svgDb(154, 56, 10, 14),
      '2. Выпрямляй руки вперёд, продолжая сдавливать снаряд ладонями.',
      svgHead(130, 30, _L) + svgSeg(130, 40, 130, 84, _L) + svgSeg(130, 84, 122, 130) + svgSeg(130, 84, 138, 130) + svgSeg(130, 54, 184, 54, _L, 4.2) + svgDb(188, 54, 10, 14) + svgArr(152, 42, 184, 42, _C),
      '3. Медленно верни снаряд к груди, не ослабляя сжатия грудных мышц.',
      svgHead(130, 30) + svgSeg(130, 40, 130, 84) + svgSeg(130, 84, 122, 130) + svgSeg(130, 84, 138, 130) + svgPoly('130,54 142,60 152,56', _C) + svgDb(156, 56, 10, 14) + svgArr(184, 68, 154, 68, _L)
    ),
    alt_band_chest_fly: altPh(
      '1. Резинка за спиной, руки широко разведены на уровне плеч, локти мягкие.',
      svgHead(130, 32) + svgSeg(130, 42, 130, 84) + svgSeg(130, 84, 122, 130) + svgSeg(130, 84, 138, 130) + svgBand(76, 56, 184, 56) + svgSeg(78, 56, 182, 56, _L, 3.6),
      '2. Своди кисти по широкой дуге перед грудью, преодолевая натяжение резинки.',
      svgHead(130, 32, _L) + svgSeg(130, 42, 130, 84, _L) + svgSeg(130, 84, 122, 130) + svgSeg(130, 84, 138, 130) + svgPoly('114,54 144,68 172,56', _L, 4) + svgBand(116, 56, 172, 56) + svgArr(92, 46, 146, 46, _C),
      '3. Пауза 1 сек при сведённых ладонях, затем плавное возвращение рук в стороны.',
      svgHead(130, 32) + svgSeg(130, 42, 130, 84) + svgSeg(130, 84, 122, 130) + svgSeg(130, 84, 138, 130) + svgSeg(88, 56, 172, 56, _C, 3.6) + svgBand(88, 56, 172, 56)
    ),
    alt_incline_pushups: altPh(
      '1. Ладони на краю устойчивого дивана/стола, корпус в одну прямую линию.',
      svgBox(154, 78, 44, 54) + svgHead(154, 44) + svgSeg(146, 56, 86, 128, _B, 4) + svgSeg(142, 60, 162, 78, _B),
      '2. Сгибай локти и опускай грудь к краю опоры, удерживая пресс напряжённым.',
      svgBox(154, 78, 44, 54) + svgHead(168, 60, _L) + svgSeg(156, 70, 86, 128, _L, 4.2) + svgPoly('154,70 144,82 162,78', _L) + svgArr(144, 50, 158, 64, _C),
      '3. Мощно оттолкнись от опоры обратно в верхнее положение.',
      svgBox(154, 78, 44, 54) + svgHead(152, 42, _L) + svgSeg(144, 54, 86, 128, _L, 4.2) + svgSeg(140, 58, 162, 78, _L) + svgArr(158, 68, 144, 48, _L)
    ),
    alt_tempo_knee_pushups: altPh(
      '1. Упор с колен, таз подкручен, спина и бёдра составляют прямую линию.',
      svgHead(164, 62) + svgSeg(154, 70, 96, 114, _B, 4) + svgSeg(96, 114, 74, 128, _B) + svgSeg(150, 74, 158, 130),
      '2. Медленно на 3 счёта опускайся к полу, не проваливая поясницу.',
      svgHead(170, 98, _L) + svgSeg(160, 104, 96, 118, _L, 4.2) + svgSeg(96, 118, 74, 128) + svgPoly('156,104 140,114 158,130', _L) + svgArr(186, 70, 186, 102, _C),
      '3. Уверенное выжимание вверх и короткая пауза на прямых руках.',
      svgHead(164, 60, _L) + svgSeg(154, 68, 96, 114, _L, 4.2) + svgSeg(96, 114, 74, 128) + svgSeg(150, 72, 158, 130, _L) + svgArr(186, 102, 186, 68, _L)
    ),
    alt_sphinx_pushups: altPh(
      '1. Планка на предплечьях, локти под плечами, тело прямое.',
      svgHead(172, 92) + svgSeg(162, 98, 78, 118, _B, 4) + svgPoly('154,102 154,128 178,128', _L, 3.8),
      '2. Опираясь ладонями, вытолкни корпус вверх, выпрямляя руки за счёт трицепса.',
      svgHead(170, 62, _L) + svgSeg(160, 70, 78, 118, _L, 4.2) + svgSeg(156, 74, 174, 128, _L, 4.2) + svgArr(190, 98, 190, 64, _C),
      '3. Подконтрольно опустись обратно на предплечья без падения локтей.',
      svgHead(172, 86, _C) + svgSeg(162, 92, 78, 118) + svgPoly('156,96 154,128 176,128', _C, 3.8) + svgArr(190, 64, 190, 94, _L)
    ),
    alt_tricep_kickback: altPh(
      '1. Наклон корпуса, локти прижаты к рёбрам и согнуты под 90°.',
      svgHead(158, 48) + svgSeg(150, 56, 110, 82, _B, 4) + svgPoly('110,82 118,108 118,130') + svgPoly('144,60 130,82 140,98', _L) + svgDb(142, 100),
      '2. Разогни предплечья строго назад до полной прямой линии руки.',
      svgHead(158, 48) + svgSeg(150, 56, 110, 82, _B, 4) + svgPoly('110,82 118,108 118,130') + svgSeg(144, 60, 94, 74, _L, 4.2) + svgDb(90, 74) + svgArr(134, 98, 96, 78, _C),
      '3. Короткая фиксация в пике трицепса и плавный возврат к 90°.',
      svgHead(158, 48) + svgSeg(150, 56, 110, 82) + svgPoly('110,82 118,108 118,130') + svgPoly('144,60 128,82 136,100', _C) + svgDb(138, 102)
    ),
    alt_arnold_press: altPh(
      '1. Гантели перед лицом, ладони развёрнуты к себе, корпус собран.',
      svgHead(130, 32) + svgSeg(130, 42, 130, 84) + svgSeg(130, 84, 122, 130) + svgSeg(130, 84, 138, 130) + svgPoly('130,52 112,60 118,44', _L) + svgPoly('130,52 148,60 142,44', _L) + svgDb(118, 40) + svgDb(142, 40),
      '2. Разворачивай локти в стороны и выжимай гантели вверх над головой.',
      svgHead(130, 34, _L) + svgSeg(130, 44, 130, 84, _L) + svgSeg(130, 84, 122, 130) + svgSeg(130, 84, 138, 130) + svgSeg(116, 48, 112, 16, _L, 4) + svgSeg(144, 48, 148, 16, _L, 4) + svgDb(112, 14) + svgDb(148, 14) + svgArr(98, 44, 98, 18, _C),
      '3. Плавно опусти гантели по обратной траектории с разворотом ладоней к лицу.',
      svgHead(130, 32) + svgSeg(130, 42, 130, 84) + svgSeg(130, 84, 122, 130) + svgSeg(130, 84, 138, 130) + svgPoly('130,52 112,60 118,44', _C) + svgPoly('130,52 148,60 142,44', _C) + svgDb(118, 40) + svgDb(142, 40)
    ),
    alt_band_shoulder_press: altPh(
      '1. Наступи на резинку стопами, концы удерживай на уровне плеч.',
      svgHead(130, 34) + svgSeg(130, 44, 130, 84) + svgSeg(130, 84, 116, 130) + svgSeg(130, 84, 144, 130) + svgBand(116, 128, 110, 50) + svgBand(144, 128, 150, 50) + svgPoly('130,52 108,64 110,50', _L) + svgPoly('130,52 152,64 150,50', _L),
      '2. Выжми резинку строго вверх, не прогибая поясницу.',
      svgHead(130, 34, _L) + svgSeg(130, 44, 130, 84, _L) + svgSeg(130, 84, 116, 130) + svgSeg(130, 84, 144, 130) + svgBand(116, 128, 112, 16) + svgBand(144, 128, 148, 16) + svgSeg(116, 52, 112, 16, _L, 4) + svgSeg(144, 52, 148, 16, _L, 4),
      '3. Подконтрольно опусти кисти к плечам, сохраняя натяжение.',
      svgHead(130, 34) + svgSeg(130, 44, 130, 84) + svgSeg(130, 84, 116, 130) + svgSeg(130, 84, 144, 130) + svgBand(116, 128, 110, 48) + svgBand(144, 128, 150, 48) + svgArr(98, 22, 98, 52, _L)
    ),
    alt_front_raises: altPh(
      '1. Стойка ровно, гантели или резинка перед бёдрами, спина зафиксирована.',
      svgHead(124, 32) + svgSeg(124, 42, 124, 84) + svgSeg(124, 84, 118, 130) + svgSeg(124, 84, 130, 130) + svgSeg(124, 52, 130, 84) + svgDb(132, 86),
      '2. Поднимай прямые руки перед собой до уровня глаз без раскачки.',
      svgHead(124, 32, _L) + svgSeg(124, 42, 124, 84, _L) + svgSeg(124, 84, 118, 130) + svgSeg(124, 84, 130, 130) + svgSeg(124, 52, 174, 44, _L, 4.2) + svgDb(178, 44) + svgArr(144, 80, 172, 50, _C),
      '3. Плавно опусти снаряд вниз, контролируя эксцентрическую фазу.',
      svgHead(124, 32) + svgSeg(124, 42, 124, 84) + svgSeg(124, 84, 118, 130) + svgSeg(124, 84, 130, 130) + svgSeg(124, 52, 156, 72, _C, 3.6) + svgDb(160, 74) + svgArr(172, 52, 144, 82, _L)
    ),
    alt_scaption_raises: altPh(
      '1. Стойка ровно, гантели по бокам, плечи опущены вниз.',
      svgHead(130, 32) + svgSeg(130, 42, 130, 84) + svgSeg(130, 84, 122, 130) + svgSeg(130, 84, 138, 130) + svgSeg(130, 52, 112, 84) + svgSeg(130, 52, 148, 84) + svgDb(110, 86) + svgDb(150, 86),
      '2. Поднимай руки в диагональной плоскости ~30° вперёд до уровня плеч.',
      svgHead(130, 32, _L) + svgSeg(130, 42, 130, 84, _L) + svgSeg(130, 84, 122, 130) + svgSeg(130, 84, 138, 130) + svgSeg(130, 52, 82, 46, _L, 4) + svgSeg(130, 52, 178, 46, _L, 4) + svgDb(80, 46) + svgDb(180, 46) + svgArr(102, 78, 84, 52, _C),
      '3. Короткая пауза на уровне плеч и плавный спуск в исходную точку.',
      svgHead(130, 32) + svgSeg(130, 42, 130, 84) + svgSeg(130, 84, 122, 130) + svgSeg(130, 84, 138, 130) + svgSeg(130, 52, 98, 70, _C) + svgSeg(130, 52, 162, 70, _C) + svgDb(96, 72) + svgDb(164, 72)
    ),
    alt_handstand_wall_hold: altPh(
      '1. Упор руками в полуметре от стены, взгляд в пол, готовимся к выходу.',
      svgWall(164) + svgHead(130, 88) + svgSeg(124, 96, 88, 72) + svgSeg(122, 98, 128, 130) + svgPoly('88,72 72,102 68,130'),
      '2. Шагни стопами по стене вверх, выстраивая тело под удобным углом.',
      svgWall(164) + svgHead(128, 96, _L) + svgSeg(128, 86, 146, 46, _L, 4.2) + svgSeg(146, 46, 160, 26, _L, 3.8) + svgSeg(128, 88, 122, 130, _L, 4.2),
      '3. Держи плечи жёстко вытолкнутыми от пола, корпус напряжён, дыхание ровное.',
      svgWall(164) + svgHead(136, 98, _C) + svgSeg(136, 88, 152, 42, _L, 4.4) + svgSeg(152, 42, 162, 22, _C, 3.8) + svgSeg(136, 88, 132, 130, _L, 4.4) + svgArr(110, 96, 110, 68, _L)
    ),
    alt_shoulder_taps_plank: altPh(
      '1. Высокая планка на прямых руках, стопы чуть шире плеч для устойчивости.',
      svgHead(174, 70) + svgSeg(164, 76, 78, 114, _B, 4) + svgSeg(158, 80, 160, 130, _B) + svgSeg(78, 114, 76, 130),
      '2. Без раскачки таза оторви одну ладонь и мягко коснись противоположного плеча.',
      svgHead(174, 70, _L) + svgSeg(164, 76, 78, 114, _L, 4.2) + svgSeg(158, 80, 160, 130, _B) + svgPoly('158,82 146,96 156,78', _C, 4) + svgArr(152, 124, 150, 86, _C),
      '3. Верни ладонь на пол и так же спокойно выполни касание другой рукой.',
      svgHead(174, 70) + svgSeg(164, 76, 78, 114, _B, 4) + svgSeg(158, 80, 160, 130, _L) + svgPoly('162,82 174,94 162,78', _L, 3.8)
    ),

    // === СПИНА, БИЦЕПС, ТРАПЕЦИИ И ШЕЯ (22) ===
    alt_single_arm_row: altPh(
      '1. Одной рукой и коленом упрись в диван/стул, спина ровная, гантель внизу.',
      svgBox(142, 86, 46, 46) + svgHead(158, 52) + svgSeg(148, 60, 98, 72, _B, 4) + svgSeg(146, 62, 158, 86) + svgSeg(102, 72, 102, 130) + svgSeg(140, 64, 136, 106) + svgDb(136, 110),
      '2. Потяни локоть вдоль корпуса к поясу, сводя лопатку к позвоночнику.',
      svgBox(142, 86, 46, 46) + svgHead(158, 52) + svgSeg(148, 60, 98, 72, _L, 4.2) + svgSeg(146, 62, 158, 86) + svgSeg(102, 72, 102, 130) + svgPoly('140,64 118,56 122,82', _L, 4) + svgDb(122, 86) + svgArr(136, 104, 122, 78, _C),
      '3. Плавная пауза наверху и медленное опускание руки с растяжением широчайших.',
      svgBox(142, 86, 46, 46) + svgHead(158, 52) + svgSeg(148, 60, 98, 72) + svgSeg(146, 62, 158, 86) + svgSeg(102, 72, 102, 130) + svgSeg(140, 64, 134, 104, _C) + svgDb(134, 108)
    ),
    alt_renegade_row: altPh(
      '1. Высокая планка с опорой на гантели, стопы шире плеч, таз ровно.',
      svgHead(174, 70) + svgSeg(164, 76, 78, 114, _B, 4) + svgSeg(158, 80, 158, 126) + svgDb(158, 128) + svgDb(166, 128),
      '2. Не разворачивая корпус, потяни одну гантель к тазу.',
      svgHead(174, 70, _L) + svgSeg(164, 76, 78, 114, _L, 4.2) + svgSeg(158, 80, 158, 126) + svgPoly('158,80 136,70 134,94', _L, 4) + svgDb(134, 96) + svgDb(158, 128) + svgArr(144, 122, 134, 86, _C),
      '3. Плавно опусти гантель на пол и выполни тягу другой рукой.',
      svgHead(174, 70) + svgSeg(164, 76, 78, 114) + svgSeg(158, 80, 158, 126, _L) + svgDb(158, 128) + svgDb(166, 128) + svgArr(134, 92, 152, 122, _L)
    ),
    alt_band_pull_apart: altPh(
      '1. Стоя ровно, прямые руки вытянуты перед собой с лёгким натяжением резинки.',
      svgHead(130, 32) + svgSeg(130, 42, 130, 84) + svgSeg(130, 84, 122, 130) + svgSeg(130, 84, 138, 130) + svgSeg(108, 56, 152, 56, _L, 3.6) + svgBand(108, 56, 152, 56),
      '2. Разводи прямые руки в стороны до касания резинкой груди, своди лопатки.',
      svgHead(130, 32, _L) + svgSeg(130, 42, 130, 84, _L) + svgSeg(130, 84, 122, 130) + svgSeg(130, 84, 138, 130) + svgSeg(74, 56, 186, 56, _L, 4) + svgBand(74, 56, 186, 56) + svgArr(104, 44, 76, 44, _C) + svgArr(156, 44, 184, 44, _C),
      '3. Задержка 1 секунда и подконтрольный возврат рук вперёд.',
      svgHead(130, 32) + svgSeg(130, 42, 130, 84) + svgSeg(130, 84, 122, 130) + svgSeg(130, 84, 138, 130) + svgSeg(104, 56, 156, 56, _C) + svgBand(104, 56, 156, 56)
    ),
    alt_reverse_snow_angel: altPh(
      '1. Лёжа на животе, грудь чуть приподнята, прямые руки вдоль бёдер.',
      svgHead(176, 110) + svgSeg(164, 114, 76, 124, _B, 4) + svgSeg(152, 116, 116, 108, _L, 3.6),
      '2. Веди прямые руки широкой дугой вперёд над головой, не касаясь пола.',
      svgHead(176, 108, _L) + svgSeg(164, 112, 76, 124, _L, 4.2) + svgSeg(152, 114, 188, 78, _L, 4) + svgArr(120, 102, 182, 82, _C),
      '3. Возвращайся к бёдрам, сводя лопатки и удерживая спину в тонусе.',
      svgHead(176, 110) + svgSeg(164, 114, 76, 124) + svgSeg(152, 116, 116, 100, _C, 3.8) + svgArr(182, 84, 120, 102, _L)
    ),
    alt_ytw_raises: altPh(
      '1. Буква Y: лёжа на животе, подними прямые руки вперёд-вверх по диагонали.',
      svgHead(130, 56, _L) + svgSeg(130, 66, 130, 122, _B, 4) + svgSeg(130, 72, 100, 34, _L, 4) + svgSeg(130, 72, 160, 34, _L, 4),
      '2. Буква T: разведи руки строго в стороны на уровне плеч, сведи лопатки.',
      svgHead(130, 56, _L) + svgSeg(130, 66, 130, 122, _B, 4) + svgSeg(84, 72, 176, 72, _C, 4.2) + svgArr(102, 42, 86, 68, _C) + svgArr(158, 42, 174, 68, _C),
      '3. Буква W: согни локти и потяни их к поясу с паузой 1 секунду.',
      svgHead(130, 56) + svgSeg(130, 66, 130, 122, _L, 4) + svgPoly('130,72 104,88 94,66', _L, 4) + svgPoly('130,72 156,88 166,66', _L, 4)
    ),
    alt_bent_over_rear_delt: altPh(
      '1. Наклон корпуса почти параллельно полу, гантели свободно опущены вниз.',
      svgHead(162, 56) + svgSeg(152, 62, 106, 76, _B, 4) + svgPoly('106,76 112,104 114,130') + svgSeg(146, 66, 146, 104) + svgDb(146, 108),
      '2. Поднимай локти широко в стороны без рывка, сводя задние дельты и верх спины.',
      svgHead(162, 56, _L) + svgSeg(152, 62, 106, 76, _L, 4.2) + svgPoly('106,76 112,104 114,130') + svgSeg(146, 66, 184, 46, _L, 4) + svgDb(186, 46) + svgArr(152, 98, 180, 54, _C),
      '3. Пауза 1 секунда наверху и медленное опускание рук обратно.',
      svgHead(162, 56) + svgSeg(152, 62, 106, 76) + svgPoly('106,76 112,104 114,130') + svgSeg(146, 66, 162, 92, _C, 3.6) + svgDb(164, 96)
    ),
    alt_bird_dog: altPh(
      '1. Упор на четвереньках: спина нейтральная, пресс напряжён.',
      svgHead(166, 66) + svgSeg(156, 74, 104, 78, _B, 4) + svgSeg(154, 76, 154, 130) + svgPoly('104,78 104,116 86,130'),
      '2. Вытяни правую руку вперёд и левую ногу назад в одну прямую линию.',
      svgHead(166, 66, _L) + svgSeg(156, 74, 104, 78, _L, 4.2) + svgSeg(154, 76, 154, 130) + svgPoly('104,78 104,116 86,130', _M, 3) + svgSeg(154, 74, 208, 72, _L, 4) + svgSeg(104, 78, 52, 74, _C, 4),
      '3. Короткая фиксация баланса, затем вернись и смени диагональ.',
      svgHead(166, 66) + svgSeg(156, 74, 104, 78) + svgSeg(154, 76, 154, 130) + svgPoly('104,78 104,116 86,130') + svgArr(196, 74, 164, 108, _L) + svgArr(62, 76, 98, 110, _L)
    ),
    alt_swimmers: altPh(
      '1. Лёжа на животе, руки вытянуты вперёд, ноги ровно, взгляд в пол.',
      svgHead(168, 108) + svgSeg(156, 114, 96, 120, _B, 4) + svgSeg(154, 114, 202, 110) + svgSeg(96, 120, 52, 122),
      '2. Одновременно подними правую руку и левую ногу плавным движением.',
      svgHead(168, 106, _L) + svgSeg(156, 112, 96, 118, _L, 4.2) + svgSeg(154, 112, 204, 82, _L, 4) + svgSeg(96, 118, 48, 92, _C, 4) + svgArr(198, 108, 198, 86, _L) + svgArr(56, 118, 56, 94, _C),
      '3. Чередуй стороны в ровном ритме, удерживая корпус без раскачки.',
      svgHead(168, 106) + svgSeg(156, 112, 96, 118) + svgSeg(154, 112, 204, 96, _C, 3.8) + svgSeg(96, 118, 48, 108, _L, 3.8)
    ),
    alt_concentration_curl: altPh(
      '1. Сидя, локоть упёрт во внутреннюю часть бедра, рука с гантелью выпрямлена.',
      svgBox(88, 96, 40, 36) + svgHead(130, 38) + svgSeg(124, 48, 106, 92) + svgPoly('106,92 142,92 144,130') + svgSeg(136, 70, 138, 106, _L) + svgDb(138, 110),
      '2. Плавно согни руку вверх к плечу, удерживая локоть полностью неподвижным.',
      svgBox(88, 96, 40, 36) + svgHead(130, 38, _L) + svgSeg(124, 48, 106, 92) + svgPoly('106,92 142,92 144,130') + svgPoly('136,70 138,90 128,62', _L, 4.2) + svgDb(128, 58) + svgArr(152, 104, 146, 62, _C),
      '3. Медленно распрямляй руку вниз до полного контроля бицепса.',
      svgBox(88, 96, 40, 36) + svgHead(130, 38) + svgSeg(124, 48, 106, 92) + svgPoly('106,92 142,92 144,130') + svgPoly('136,70 138,94 140,80', _C) + svgDb(140, 78)
    ),
    alt_zottman_curl: altPh(
      '1. Стойка ровно, ладони смотрят вперёд, гантели внизу у бёдер.',
      svgHead(130, 32) + svgSeg(130, 42, 130, 84) + svgSeg(130, 84, 122, 130) + svgSeg(130, 84, 138, 130) + svgSeg(130, 52, 116, 86) + svgSeg(130, 52, 144, 86) + svgDb(116, 88) + svgDb(144, 88),
      '2. Подъём на бицепс ладонями вверх, наверху разворот кистей вниз.',
      svgHead(130, 32, _L) + svgSeg(130, 42, 130, 84, _L) + svgSeg(130, 84, 122, 130) + svgSeg(130, 84, 138, 130) + svgPoly('130,52 114,72 118,46', _L, 4) + svgPoly('130,52 146,72 142,46', _L, 4) + svgDb(118, 44) + svgDb(142, 44) + svgArr(102, 76, 106, 46, _C),
      '3. Медленное опускание обратным хватом для проработки предплечий.',
      svgHead(130, 32) + svgSeg(130, 42, 130, 84) + svgSeg(130, 84, 122, 130) + svgSeg(130, 84, 138, 130) + svgPoly('130,52 112,76 118,74', _C, 4) + svgPoly('130,52 148,76 142,74', _C, 4) + svgDb(118, 76) + svgDb(142, 76) + svgArr(160, 48, 160, 80, _L)
    ),
    alt_cross_body_hammer: altPh(
      '1. Стойка ровно, нейтральный хват (большие пальцы вверх).',
      svgHead(130, 32) + svgSeg(130, 42, 130, 84) + svgSeg(130, 84, 122, 130) + svgSeg(130, 84, 138, 130) + svgSeg(130, 52, 112, 86) + svgSeg(130, 52, 148, 86) + svgDb(112, 88, 7, 14) + svgDb(148, 88, 7, 14),
      '2. Веди одну гантель по диагонали к противоположному плечу, локоть прижат.',
      svgHead(130, 32, _L) + svgSeg(130, 42, 130, 84) + svgSeg(130, 84, 122, 130) + svgSeg(130, 84, 138, 130) + svgPoly('130,52 148,72 128,50', _L, 4.2) + svgDb(126, 48, 7, 14) + svgSeg(130, 52, 112, 86) + svgDb(112, 88, 7, 14),
      '3. Опусти руку и выполни перекрёстный подъём другой рукой.',
      svgHead(130, 32) + svgSeg(130, 42, 130, 84) + svgSeg(130, 84, 122, 130) + svgSeg(130, 84, 138, 130) + svgPoly('130,52 112,72 132,50', _C, 4.2) + svgDb(134, 48, 7, 14) + svgSeg(130, 52, 148, 86) + svgDb(148, 88, 7, 14)
    ),
    alt_reverse_curl: altPh(
      '1. Хват сверху (ладони направлены вниз), локти прижаты к корпусу.',
      svgHead(128, 32) + svgSeg(128, 42, 128, 84) + svgSeg(128, 84, 120, 130) + svgSeg(128, 84, 136, 130) + svgSeg(128, 52, 142, 84) + svgDb(146, 86, 16, 6),
      '2. Сгибай руки вверх, не задирая локти и сохраняя кисти ровными.',
      svgHead(128, 32, _L) + svgSeg(128, 42, 128, 84, _L) + svgSeg(128, 84, 120, 130) + svgSeg(128, 84, 136, 130) + svgPoly('128,52 132,74 152,54', _L, 4.2) + svgDb(154, 52, 16, 6) + svgArr(162, 84, 162, 54, _C),
      '3. Подконтрольное опускание, чувствуя работу предплечий и брахиалиса.',
      svgHead(128, 32) + svgSeg(128, 42, 128, 84) + svgSeg(128, 84, 120, 130) + svgSeg(128, 84, 136, 130) + svgPoly('128,52 132,78 148,74', _C) + svgDb(150, 74, 16, 6)
    ),
    alt_doorframe_bicep_pull: altPh(
      '1. Возьмись за край косяка/опоры, стопы близко к ней, корпус отклонён назад.',
      svgWall(164, 16, 132) + svgHead(112, 42) + svgSeg(116, 52, 138, 92, _B, 4) + svgSeg(138, 92, 154, 130) + svgSeg(118, 56, 162, 58, _L, 3.8),
      '2. Силой рук притяни грудь к краю косяка, не прогибая поясницу.',
      svgWall(164, 16, 132) + svgHead(142, 40, _L) + svgSeg(144, 50, 150, 92, _L, 4.2) + svgSeg(150, 92, 156, 130) + svgPoly('144,54 148,68 162,58', _L, 4) + svgArr(122, 48, 146, 48, _C),
      '3. Плавно вернись назад, сохраняя натяжение в бицепсах и спине.',
      svgWall(164, 16, 132) + svgHead(116, 44) + svgSeg(120, 54, 140, 92) + svgSeg(140, 92, 154, 130) + svgSeg(122, 58, 162, 58, _C, 3.6) + svgArr(144, 62, 122, 62, _L)
    ),
    alt_backpack_curl: altPh(
      '1. Нагруженный рюкзак в руках перед собой, спина прямая.',
      svgHead(124, 32) + svgSeg(124, 42, 124, 84) + svgSeg(124, 84, 118, 130) + svgSeg(124, 84, 130, 130) + svgSeg(124, 52, 140, 82) + svgBox(134, 82, 22, 26),
      '2. Сгибай руки в локтях и поднимай рюкзак к груди без раскачки.',
      svgHead(124, 32, _L) + svgSeg(124, 42, 124, 84, _L) + svgSeg(124, 84, 118, 130) + svgSeg(124, 84, 130, 130) + svgPoly('124,52 128,74 148,62', _L, 4) + svgBox(140, 56, 22, 26) + svgArr(168, 92, 168, 60, _C),
      '3. Медленно опусти рюкзак вниз, сохраняя напряжение до самого конца.',
      svgHead(124, 32) + svgSeg(124, 42, 124, 84) + svgSeg(124, 84, 118, 130) + svgSeg(124, 84, 130, 130) + svgPoly('124,52 130,78 144,78', _C) + svgBox(136, 76, 22, 26)
    ),
    alt_skull_crusher_floor: altPh(
      '1. Лёжа на спине, плечи строго вертикально, гантели/гриф над головой.',
      svgHead(76, 116) + svgSeg(86, 120, 138, 122, _B, 4) + svgPoly('138,122 164,102 174,130') + svgSeg(98, 118, 98, 62, _L, 4) + svgDb(98, 58, 16, 6),
      '2. Сгибай только локти, плавно опуская снаряд к затылку.',
      svgHead(76, 116) + svgSeg(86, 120, 138, 122) + svgPoly('138,122 164,102 174,130') + svgPoly('98,118 98,84 68,94', _L, 4.2) + svgDb(64, 96, 16, 6) + svgArr(92, 62, 70, 86, _C),
      '3. Разгибай руки обратно строго вверх за счёт трицепсов.',
      svgHead(76, 116) + svgSeg(86, 120, 138, 122) + svgPoly('138,122 164,102 174,130') + svgSeg(98, 118, 98, 60, _C, 4.2) + svgDb(98, 56, 16, 6) + svgArr(72, 86, 92, 60, _L)
    ),
    alt_band_tricep_pushdown: altPh(
      '1. Локти плотно прижаты к бокам, кисти держат резинку на уровне груди.',
      svgWall(166, 16, 132) + svgHead(122, 32) + svgSeg(122, 42, 122, 84) + svgSeg(122, 84, 116, 130) + svgSeg(122, 84, 128, 130) + svgBand(164, 24, 140, 62) + svgPoly('122,52 122,70 140,62', _L, 3.8),
      '2. Полностью выпрямляй руки вниз, сохраняя локти неподвижными.',
      svgWall(166, 16, 132) + svgHead(122, 32, _L) + svgSeg(122, 42, 122, 84, _L) + svgSeg(122, 84, 116, 130) + svgSeg(122, 84, 128, 130) + svgBand(164, 24, 138, 94) + svgPoly('122,52 122,72 138,94', _L, 4.2) + svgArr(152, 66, 152, 94, _C),
      '3. Короткая пауза в нижней точке и плавный подъём кистей к груди.',
      svgWall(166, 16, 132) + svgHead(122, 32) + svgSeg(122, 42, 122, 84) + svgSeg(122, 84, 116, 130) + svgSeg(122, 84, 128, 130) + svgBand(164, 24, 140, 64) + svgPoly('122,52 122,70 140,64', _C)
    ),
    alt_floor_tricep_dips: altPh(
      '1. Поза «краб» на полу: ладони позади таза пальцами вперёд, таз приподнят.',
      svgHead(88, 68) + svgSeg(94, 78, 130, 100, _B, 4) + svgPoly('130,100 156,88 168,130') + svgSeg(96, 82, 86, 130, _L, 3.8),
      '2. Сгибай локти строго назад и мягко опускай таз почти к самому полу.',
      svgHead(90, 82, _L) + svgSeg(96, 92, 130, 120, _L, 4.2) + svgPoly('130,120 156,96 168,130') + svgPoly('98,94 82,110 86,130', _L, 4) + svgArr(118, 94, 118, 116, _C),
      '3. Мощно вытолкни себя вверх, полностью разгибая руки в локтях.',
      svgHead(88, 66, _L) + svgSeg(94, 76, 130, 96, _L, 4.2) + svgPoly('130,96 156,88 168,130') + svgSeg(96, 80, 86, 130, _L, 4.2) + svgArr(118, 116, 118, 90, _L)
    ),
    alt_close_pushup_knees: altPh(
      '1. Упор с колен, ладони уже плеч, тело в одну ровную линию.',
      svgHead(162, 62) + svgSeg(152, 70, 96, 114, _B, 4) + svgSeg(96, 114, 74, 128) + svgSeg(148, 74, 152, 130, _L),
      '2. Опускайся вниз, позволяя локтям скользить плотно вдоль рёбер.',
      svgHead(168, 96, _L) + svgSeg(158, 102, 96, 118, _L, 4.2) + svgSeg(96, 118, 74, 128) + svgPoly('152,102 132,108 152,130', _L, 4) + svgArr(182, 68, 182, 100, _C),
      '3. Выжми себя вверх за счёт трицепсов до ровных рук.',
      svgHead(162, 60, _L) + svgSeg(152, 68, 96, 114, _L, 4.2) + svgSeg(96, 114, 74, 128) + svgSeg(148, 72, 152, 130, _L)
    ),
    alt_band_shrugs: altPh(
      '1. Наступи на резинку, удерживай её по бокам на прямых руках.',
      svgHead(130, 32) + svgSeg(130, 42, 130, 86) + svgSeg(130, 86, 116, 130) + svgSeg(130, 86, 144, 130) + svgSeg(118, 52, 112, 86) + svgSeg(142, 52, 148, 86) + svgBand(116, 128, 112, 86) + svgBand(144, 128, 148, 86),
      '2. Потяни плечи строго вверх к ушам и задержи на 2 секунды.',
      svgHead(130, 32, _L) + svgSeg(130, 42, 130, 86, _L) + svgSeg(130, 86, 116, 130) + svgSeg(130, 86, 144, 130) + svgSeg(116, 40, 112, 74, _L, 4) + svgSeg(144, 40, 148, 74, _L, 4) + svgBand(116, 128, 112, 74) + svgBand(144, 128, 148, 74) + svgArr(102, 60, 102, 36, _C) + svgArr(158, 60, 158, 36, _C),
      '3. Плавно расслабь и опусти плечи вниз, растягивая трапеции.',
      svgHead(130, 32) + svgSeg(130, 42, 130, 86) + svgSeg(130, 86, 116, 130) + svgSeg(130, 86, 144, 130) + svgSeg(118, 54, 112, 88, _C) + svgSeg(142, 54, 148, 88, _C)
    ),
    alt_farmers_walk: altPh(
      '1. Возьми тяжёлые гантели по бокам, спина прямая, плечи отведены назад.',
      svgHead(130, 30) + svgSeg(130, 40, 130, 82) + svgSeg(130, 82, 124, 130) + svgSeg(130, 82, 136, 130) + svgSeg(122, 50, 114, 88) + svgSeg(138, 50, 146, 88) + svgDb(112, 92, 10, 12) + svgDb(148, 92, 10, 12),
      '2. Ровный контролируемый шаг вперёд с жёстким кором и хватом.',
      svgHead(142, 30, _L) + svgSeg(142, 40, 142, 82, _L, 4.2) + svgPoly('142,82 158,106 164,130', _L) + svgPoly('142,82 126,108 118,130') + svgSeg(142, 50, 132, 88) + svgDb(132, 92, 10, 12) + svgArr(162, 42, 186, 42, _C),
      '3. Короткий шаг без раскачки плеч, сохраняя осанку до конца дистанции.',
      svgHead(162, 30) + svgSeg(162, 40, 162, 82) + svgPoly('162,82 174,106 178,130') + svgPoly('162,82 146,106 140,130', _L) + svgSeg(162, 50, 152, 88) + svgDb(152, 92, 10, 12)
    ),
    alt_neck_towel_resistance: altPh(
      '1. Полотенце охватывает затылок, спина прямая, взгляд ровно вперёд.',
      svgHead(130, 44, _B, 14) + svgSeg(130, 58, 130, 118, _B, 4.2) + svgSeg(108, 44, 152, 68, _C, 3.2) + svgPoly('130,68 158,76 154,66', _L),
      '2. Руки удерживают лёгкое натяжение вперёд, затылок мягко давит назад.',
      svgHead(128, 44, _L, 14) + svgSeg(130, 58, 130, 118, _L, 4.2) + svgSeg(106, 44, 152, 66, _C, 3.6) + svgArr(102, 44, 82, 44, _L) + svgArr(160, 62, 180, 62, _C),
      '3. Фиксация 5–10 секунд без рывков, затем плавное расслабление.',
      svgHead(130, 44, _B, 14) + svgSeg(130, 58, 130, 118) + svgSeg(110, 44, 148, 72, _M, 3) + svgPoly('130,68 156,78 148,72', _B)
    ),
    alt_chin_tucks: altPh(
      '1. Сядь или встань ровно, голова в естественном положении, плечи расслаблены.',
      svgHead(138, 44, _B, 14) + svgSeg(132, 58, 126, 120, _B, 4.2) + svgSeg(126, 70, 148, 70, _M, 2),
      '2. Плавно задвинь подбородок назад, вытягивая макушку вверх («двойной подбородок»).',
      svgHead(126, 42, _L, 14) + svgSeg(126, 56, 126, 120, _L, 4.4) + svgArr(152, 44, 134, 44, _C) + svgArr(126, 26, 126, 14, _L),
      '3. Удерживай 2–3 секунды и мягко верни голову в нейтраль.',
      svgHead(134, 44, _C, 14) + svgSeg(130, 58, 126, 120) + svgArr(126, 44, 144, 44, _L)
    ),
    alt_neck_side_raises_lying: altPh(
      '1. Лёжа на боку, корпус и ноги в прямую линию, голова приподнята над полом.',
      svgHead(78, 108, _B, 12) + svgSeg(90, 114, 186, 122, _B, 4.2) + svgSeg(102, 114, 124, 128),
      '2. Плавно тяни верхнее ухо к плечу, напрягая боковые мышцы шеи.',
      svgHead(80, 90, _L, 12) + svgSeg(92, 108, 186, 122, _L, 4.2) + svgArr(74, 112, 74, 86, _C),
      '3. Медленно верни голову в нейтраль без касания пола и повтори.',
      svgHead(78, 110, _C, 12) + svgSeg(90, 114, 186, 122) + svgArr(74, 88, 74, 114, _L)
    ),
    alt_neck_rotation_lying: altPh(
      '1. Лёжа на спине, затылок слегка приподнят на 2–3 см от пола.',
      svgHead(130, 86, _B, 18) + svgSeg(130, 104, 130, 128, _B, 4.5) + svgSeg(98, 112, 162, 112, _B, 4.2) + `<circle cx="130" cy="82" r="2.5" fill="${_L}"/>`,
      '2. Спокойный поворот головы влево без боли и рывков.',
      svgHead(130, 86, _L, 18) + svgSeg(130, 104, 130, 128) + svgSeg(98, 112, 162, 112) + `<circle cx="118" cy="82" r="2.8" fill="${_C}"/>` + svgArr(128, 62, 100, 62, _C),
      '3. Плавный поворот головы вправо с постоянным мягким контролем.',
      svgHead(130, 86, _L, 18) + svgSeg(130, 104, 130, 128) + svgSeg(98, 112, 162, 112) + `<circle cx="142" cy="82" r="2.8" fill="${_L}"/>` + svgArr(132, 62, 160, 62, _L)
    ),

    // === ПРЕСС И КАРДИО (10) ===
    alt_dead_bug: altPh(
      '1. Лёжа на спине, поясница прижата к полу, руки вверх, колени под 90°.',
      svgHead(70, 116) + svgSeg(80, 122, 136, 122, _B, 4.2) + svgSeg(92, 120, 92, 74, _L, 3.6) + svgPoly('136,122 136,84 164,84', _B, 3.8),
      '2. Плавно вытяни правую руку назад и левую ногу вперёд над полом.',
      svgHead(70, 116, _L) + svgSeg(80, 122, 136, 122, _L, 4.4) + svgSeg(92, 120, 46, 108, _C, 4) + svgSeg(136, 122, 194, 114, _L, 4) + svgPoly('136,122 136,84 164,84', _M, 2.8),
      '3. Вернись в центр, не отрывая поясницу, и смени противоположную пару.',
      svgHead(70, 116) + svgSeg(80, 122, 136, 122) + svgSeg(92, 120, 92, 74, _L) + svgPoly('136,122 136,84 164,84', _L)
    ),
    alt_side_plank: altPh(
      '1. Упор на одно предплечье сбоку, локоть строго под плечом, стопы вместе.',
      svgHead(174, 80) + svgSeg(164, 88, 72, 122, _B, 4) + svgPoly('158,92 158,128 178,128', _L, 3.8),
      '2. Подними таз так, чтобы тело образовало жёсткую прямую линию от головы до стоп.',
      svgHead(174, 62, _L) + svgSeg(164, 70, 72, 122, _L, 4.4) + svgPoly('158,76 158,128 178,128', _L, 4) + svgSeg(156, 72, 156, 36, _C, 3.2),
      '3. Держи статику без провисания таза, затем повтори на другую сторону.',
      svgHead(174, 62, _C) + svgSeg(164, 70, 72, 122, _L, 4.4) + svgPoly('158,76 158,128 178,128', _C, 4) + svgArr(120, 116, 120, 88, _L)
    ),
    alt_russian_twist: altPh(
      '1. Сидя с прямой спиной под углом ~45°, стопы на полу или слегка приподняты.',
      svgHead(112, 56) + svgSeg(116, 66, 132, 108, _B, 4.2) + svgPoly('132,108 162,92 178,126') + svgDb(144, 78),
      '2. Поверни грудную клетку вправо, сохраняя спину ровной и пресс напряжённым.',
      svgHead(112, 56, _L) + svgSeg(116, 66, 132, 108, _L, 4.2) + svgPoly('132,108 162,92 178,126') + svgSeg(122, 76, 156, 66, _L, 3.8) + svgDb(160, 64) + svgArr(136, 56, 162, 56, _C),
      '3. Плавно поверни корпус влево, удерживая контроль на косых мышцах.',
      svgHead(112, 56, _C) + svgSeg(116, 66, 132, 108, _C, 4.2) + svgPoly('132,108 162,92 178,126') + svgSeg(122, 76, 86, 84, _C, 3.8) + svgDb(82, 84) + svgArr(116, 56, 88, 56, _L)
    ),
    alt_heel_touches: altPh(
      '1. Лёжа на спине, колени согнуты, лопатки слегка приподняты от пола.',
      svgHead(72, 102) + svgSeg(82, 110, 132, 122, _B, 4.2) + svgPoly('132,122 158,92 174,130') + svgSeg(94, 112, 136, 114),
      '2. Наклонись корпусом вправо и коснись ладонью правой пятки.',
      svgHead(82, 102, _L) + svgSeg(92, 110, 134, 122, _L, 4.4) + svgPoly('134,122 158,92 174,130') + svgSeg(102, 112, 170, 128, _L, 4) + svgArr(128, 104, 166, 122, _C),
      '3. Не опуская лопатки на пол, плавно потянись другой рукой к левой пятке.',
      svgHead(80, 102, _C) + svgSeg(90, 110, 134, 122, _C, 4.2) + svgPoly('134,122 158,92 174,130') + svgSeg(100, 112, 164, 126, _C, 4)
    ),
    alt_high_knees: altPh(
      '1. Стойка на носках, корпус чуть вперёд, руки согнуты как при беге.',
      svgHead(130, 32) + svgSeg(130, 42, 130, 82) + svgSeg(130, 82, 122, 130) + svgSeg(130, 82, 138, 130) + svgPoly('130,52 114,68 124,62') + svgPoly('130,52 146,66 156,56'),
      '2. Мощно подними правое колено до уровня таза, противоположная рука идёт вверх.',
      svgHead(130, 28, _L) + svgSeg(130, 38, 128, 78, _L, 4.2) + svgSeg(128, 78, 122, 130, _B) + svgPoly('128,78 164,74 162,108', _L, 4.2) + svgPoly('128,48 152,58 160,42', _C, 3.6) + svgArr(162, 118, 162, 78, _C),
      '3. Мягко приземлись на носок и сразу вынеси левое колено вверх в темпе.',
      svgHead(130, 28, _C) + svgSeg(130, 38, 132, 78, _C, 4.2) + svgSeg(132, 78, 138, 130, _B) + svgPoly('132,78 96,74 98,108', _C, 4.2) + svgPoly('132,48 108,58 100,42', _L, 3.6)
    ),
    alt_mountain_climbers: altPh(
      '1. Высокая планка на прямых руках, тело вытянуто в ровную линию.',
      svgHead(174, 68) + svgSeg(164, 76, 80, 114, _B, 4) + svgSeg(158, 80, 158, 130) + svgSeg(80, 114, 72, 130),
      '2. Быстро подтяни правое колено к груди, не поднимая таз высоко вверх.',
      svgHead(174, 68, _L) + svgSeg(164, 76, 80, 114, _L, 4.2) + svgSeg(158, 80, 158, 130) + svgPoly('80,114 134,88 122,126', _L, 4.2) + svgArr(98, 118, 134, 92, _C),
      '3. Чётко меняй ноги в беговом ритме, сохраняя плечи ровно над ладонями.',
      svgHead(174, 68, _C) + svgSeg(164, 76, 80, 114, _C, 4.2) + svgSeg(158, 80, 158, 130) + svgPoly('80,114 128,96 116,126', _C, 4.2) + svgSeg(80, 114, 66, 130, _M, 3)
    ),
    alt_skater_jumps: altPh(
      '1. Пружинистая стойка на правой ноге, левая чуть согнута позади.',
      svgHead(162, 42) + svgSeg(158, 52, 150, 88) + svgPoly('150,88 168,108 164,130', _L) + svgPoly('150,88 124,104 114,122', _M, 3) + svgSeg(156, 58, 130, 74),
      '2. Прыжок по дуге в сторону с мягким приземлением и балансом на левой ноге.',
      svgHead(130, 32, _C) + svgSeg(126, 42, 128, 80, _C, 4) + svgPoly('128,80 152,98 162,118') + svgPoly('128,80 106,102 96,124') + svgArr(158, 60, 100, 60, _C),
      '3. Приземление на левую стопу, правая нога уходит назад по диагонали.',
      svgHead(96, 42, _L) + svgSeg(100, 52, 108, 88, _L, 4.2) + svgPoly('108,88 90,108 94,130', _L, 4) + svgPoly('108,88 134,104 144,122', _M, 3) + svgSeg(102, 58, 128, 74)
    ),
    alt_fast_feet: altPh(
      '1. Полуприсед на носках, корпус чуть вперёд, локти согнуты у корпуса.',
      svgHead(128, 44) + svgSeg(128, 54, 124, 90) + svgPoly('124,90 112,110 108,128') + svgPoly('124,90 142,110 146,128') + svgPoly('126,62 142,74 150,62'),
      '2. Максимально быстрые мелкие касания носками пола — левый, правый.',
      svgHead(128, 42, _L) + svgSeg(128, 52, 124, 88, _L, 4.2) + svgPoly('124,88 110,104 106,118', _L, 4) + svgPoly('124,88 142,108 146,130', _C, 4) + svgArr(106, 128, 106, 114, _L) + svgArr(146, 114, 146, 128, _C),
      '3. Поддерживай высокую частоту и лёгкость шагов, не задерживай дыхание.',
      svgHead(128, 42, _C) + svgSeg(128, 52, 124, 88, _C, 4.2) + svgPoly('124,88 110,108 106,130', _C, 4) + svgPoly('124,88 142,104 146,118', _L, 4)
    )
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
          phases: ALT_EXERCISE_PHASES[a.id] || basePhases,
          alternatives: [baseId, ...alts.filter((x) => x.id !== a.id).map((x) => x.id)]
        };
      }
    });
  });

  // Таймеры для кардио и статических упражнений (сек за 1 подход)
  const TIMED_EXERCISES = {
    jump_rope_intervals: { beginner: 45, experienced: 60, expert: 80 },
    jumping_jacks: { beginner: 30, experienced: 40, expert: 50 },
    plank_ankle_taps: { beginner: 30, experienced: 45, expert: 60 },
    superman_back: { beginner: 30, experienced: 45, expert: 60 },
    neck_isometric_holds: { beginner: 30, experienced: 45, expert: 60 },
    alt_wall_sit_hold: { beginner: 30, experienced: 45, expert: 60 },
    alt_handstand_wall_hold: { beginner: 25, experienced: 40, expert: 60 },
    alt_side_plank: { beginner: 30, experienced: 40, expert: 60 },
    alt_high_knees: { beginner: 25, experienced: 35, expert: 45 },
    alt_mountain_climbers: { beginner: 25, experienced: 35, expert: 45 },
    alt_skater_jumps: { beginner: 30, experienced: 40, expert: 50 },
    alt_fast_feet: { beginner: 20, experienced: 30, expert: 40 }
  };

  Object.keys(TIMED_EXERCISES).forEach((id) => {
    if (EXERCISES[id]) {
      EXERCISES[id].isTimed = true;
      EXERCISES[id].workSecByLevel = TIMED_EXERCISES[id];
    }
  });

  // Разметка односторонних и поочерёдных упражнений для понятных подписей в UI и плеере
  const EXERCISE_SIDE_MODES = {
    // Повторения: на каждую ногу
    lunges_dumbbells: 'per_leg',
    reverse_lunges_bw: 'per_leg',
    donkey_kicks_ankle: 'per_leg',
    side_leg_raises_band: 'per_leg',
    bench_step_up: 'per_leg',
    bench_split_squat: 'per_leg',
    alt_bulgarian_split_squat: 'per_leg',
    alt_curtsy_lunge: 'per_leg',
    alt_step_up_chair: 'per_leg',
    alt_single_leg_rdl: 'per_leg',
    alt_single_leg_glute_bridge: 'per_leg',
    alt_walking_lunges: 'per_leg',
    alt_side_lunges: 'per_leg',
    alt_split_squat_iso: 'per_leg',
    alt_fire_hydrant: 'per_leg',
    alt_straight_leg_kickback: 'per_leg',
    alt_clamshell: 'per_leg',
    alt_cossack_squat: 'per_leg',
    alt_march_glute_bridge: 'per_leg',
    // Повторения: на каждую руку
    kb_row: 'per_arm',
    alt_single_arm_row: 'per_arm',
    alt_concentration_curl: 'per_arm',
    alt_renegade_row: 'per_arm',
    alt_cross_body_hammer: 'per_arm',
    // Повторения: на каждую сторону (кор, шея, планка с касаниями)
    bicycle_crunches: 'per_side',
    ab_wheel_diagonal: 'per_side',
    alt_bird_dog: 'per_side',
    alt_swimmers: 'per_side',
    alt_dead_bug: 'per_side',
    alt_russian_twist: 'per_side',
    alt_heel_touches: 'per_side',
    alt_shoulder_taps_plank: 'per_side',
    alt_neck_side_raises_lying: 'per_side',
    // Таймерные: обе стороны внутри каждого подхода с паузой на смену 5 сек
    alt_side_plank: 'timed_both_sides',
    // Таймерные: 4 направления внутри подхода
    neck_isometric_holds: 'timed_4_ways'
  };

  Object.keys(EXERCISE_SIDE_MODES).forEach((id) => {
    if (EXERCISES[id]) {
      EXERCISES[id].sideMode = EXERCISE_SIDE_MODES[id];
      if (EXERCISE_SIDE_MODES[id] === 'timed_both_sides') {
        EXERCISES[id].sideSwitchSec = 5;
      }
    }
  });

  // Индивидуальные энергозатраты по упражнениям (мужская база; для женщин × 0.72)
  // Для таймерных — kcalPerMin (за минуту чистой работы), для обычных — kcalPerSet (за 1 подход)
  const EXERCISE_KCAL_RATES = {
    // Высокоинтенсивное кардио (kcalPerMin)
    jump_rope_intervals: { kcalPerMin: 13.5 },
    alt_fast_feet: { kcalPerMin: 12.0 },
    alt_high_knees: { kcalPerMin: 11.8 },
    alt_mountain_climbers: { kcalPerMin: 11.2 },
    alt_skater_jumps: { kcalPerMin: 10.8 },
    jumping_jacks: { kcalPerMin: 10.2 },
    // Статические таймерные (kcalPerMin)
    alt_handstand_wall_hold: { kcalPerMin: 6.2 },
    alt_wall_sit_hold: { kcalPerMin: 5.8 },
    plank_ankle_taps: { kcalPerMin: 5.4 },
    alt_side_plank: { kcalPerMin: 5.0 },
    superman_back: { kcalPerMin: 4.5 },
    neck_isometric_holds: { kcalPerMin: 2.8 },
    // Крупные базовые ноги / ягодицы (kcalPerSet)
    goblet_squat: { kcalPerSet: 11.2 },
    sumo_squat_glutes: { kcalPerSet: 10.6 },
    romanian_deadlift: { kcalPerSet: 11.0 },
    lunges_dumbbells: { kcalPerSet: 11.4 },
    weighted_glute_bridge: { kcalPerSet: 9.8 },
    alt_bulgarian_split_squat: { kcalPerSet: 11.8 },
    alt_curtsy_lunge: { kcalPerSet: 10.6 },
    alt_single_leg_rdl: { kcalPerSet: 10.0 },
    alt_good_morning: { kcalPerSet: 9.4 },
    alt_hip_thrust_sofa: { kcalPerSet: 10.4 },
    alt_walking_lunges: { kcalPerSet: 11.6 },
    alt_side_lunges: { kcalPerSet: 10.4 },
    alt_step_up_chair: { kcalPerSet: 10.5 },
    alt_cossack_squat: { kcalPerSet: 9.8 },
    // Ноги / ягодицы со своим весом и резинкой
    bodyweight_squat: { kcalPerSet: 9.2 },
    reverse_lunges_bw: { kcalPerSet: 9.4 },
    glute_bridge: { kcalPerSet: 7.4 },
    alt_frog_pump: { kcalPerSet: 7.2 },
    alt_pulse_squat: { kcalPerSet: 9.6 },
    alt_single_leg_glute_bridge: { kcalPerSet: 8.2 },
    alt_march_glute_bridge: { kcalPerSet: 7.8 },
    alt_banded_bridge_abduction: { kcalPerSet: 7.8 },
    alt_split_squat_iso: { kcalPerSet: 9.2 },
    donkey_kicks_ankle: { kcalPerSet: 6.4 },
    side_leg_raises_band: { kcalPerSet: 6.2 },
    alt_fire_hydrant: { kcalPerSet: 6.2 },
    alt_straight_leg_kickback: { kcalPerSet: 6.6 },
    alt_clamshell: { kcalPerSet: 5.2 },
    alt_monster_walk: { kcalPerSet: 8.4 },
    // Грудь, спина, плечи (базовые)
    floor_press: { kcalPerSet: 9.0 },
    pushups: { kcalPerSet: 9.4 },
    diamond_pushups: { kcalPerSet: 9.2 },
    bent_over_row: { kcalPerSet: 9.6 },
    overhead_press: { kcalPerSet: 8.8 },
    pike_pushups: { kcalPerSet: 9.2 },
    alt_close_grip_floor_press: { kcalPerSet: 8.8 },
    alt_decline_pushups: { kcalPerSet: 9.8 },
    alt_incline_pushups: { kcalPerSet: 7.8 },
    alt_tempo_knee_pushups: { kcalPerSet: 8.0 },
    alt_sphinx_pushups: { kcalPerSet: 8.8 },
    alt_single_arm_row: { kcalPerSet: 9.2 },
    alt_renegade_row: { kcalPerSet: 10.6 },
    alt_arnold_press: { kcalPerSet: 8.8 },
    alt_band_shoulder_press: { kcalPerSet: 7.8 },
    alt_shoulder_taps_plank: { kcalPerSet: 8.4 },
    alt_doorframe_bicep_pull: { kcalPerSet: 7.4 },
    alt_farmers_walk: { kcalPerSet: 9.2 },
    // Средние базовые и пресс
    dumbbell_flyes_floor: { kcalPerSet: 6.8 },
    band_row: { kcalPerSet: 7.4 },
    band_face_pull: { kcalPerSet: 6.2 },
    chair_tricep_dips: { kcalPerSet: 8.0 },
    bicycle_crunches: { kcalPerSet: 7.6 },
    alt_svend_press: { kcalPerSet: 6.6 },
    alt_band_chest_fly: { kcalPerSet: 6.6 },
    alt_band_pull_apart: { kcalPerSet: 5.8 },
    alt_bent_over_rear_delt: { kcalPerSet: 6.6 },
    alt_floor_tricep_dips: { kcalPerSet: 7.4 },
    alt_close_pushup_knees: { kcalPerSet: 7.6 },
    alt_dead_bug: { kcalPerSet: 6.0 },
    alt_russian_twist: { kcalPerSet: 7.2 },
    alt_heel_touches: { kcalPerSet: 6.2 },
    // Изоляция рук, плеч и трапеций
    lateral_raises: { kcalPerSet: 5.8 },
    bicep_curls: { kcalPerSet: 6.2 },
    hammer_curls: { kcalPerSet: 6.2 },
    towel_isometric_curl: { kcalPerSet: 5.4 },
    overhead_tricep_ext: { kcalPerSet: 6.0 },
    trapezoid_shrugs: { kcalPerSet: 6.4 },
    alt_tricep_kickback: { kcalPerSet: 5.6 },
    alt_front_raises: { kcalPerSet: 5.8 },
    alt_scaption_raises: { kcalPerSet: 5.8 },
    alt_concentration_curl: { kcalPerSet: 5.6 },
    alt_zottman_curl: { kcalPerSet: 6.2 },
    alt_cross_body_hammer: { kcalPerSet: 6.0 },
    alt_reverse_curl: { kcalPerSet: 5.8 },
    alt_backpack_curl: { kcalPerSet: 6.4 },
    alt_skull_crusher_floor: { kcalPerSet: 6.2 },
    alt_band_tricep_pushdown: { kcalPerSet: 5.4 },
    alt_band_shrugs: { kcalPerSet: 5.8 },
    // Шея, осанка, лёгкий кор
    neck_flexion_extension_lying: { kcalPerSet: 3.4 },
    alt_neck_towel_resistance: { kcalPerSet: 3.4 },
    alt_chin_tucks: { kcalPerSet: 2.8 },
    alt_neck_side_raises_lying: { kcalPerSet: 3.2 },
    alt_neck_rotation_lying: { kcalPerSet: 3.0 },
    alt_reverse_snow_angel: { kcalPerSet: 4.8 },
    alt_ytw_raises: { kcalPerSet: 5.0 },
    alt_bird_dog: { kcalPerSet: 5.2 },
    alt_swimmers: { kcalPerSet: 5.6 }
  };

  Object.keys(EXERCISE_KCAL_RATES).forEach((id) => {
    if (EXERCISES[id]) {
      Object.assign(EXERCISES[id], EXERCISE_KCAL_RATES[id]);
    }
  });

  function getExerciseWorkSec(ex, level = 'experienced') {
    if (!ex || !ex.isTimed) return 0;
    const byLvl = ex.workSecByLevel || {};
    if (byLvl[level]) return Number(byLvl[level]);
    if (level === 'beginner') return 30;
    if (level === 'expert') return 60;
    return 45;
  }

  function getExerciseSideLabel(ex) {
    if (!ex || !ex.sideMode) return '';
    if (ex.sideMode === 'per_leg') return 'на каждую ногу';
    if (ex.sideMode === 'per_arm') return 'на каждую руку';
    if (ex.sideMode === 'per_side') return 'на каждую сторону';
    if (ex.sideMode === 'timed_both_sides') {
      const sw = Number(ex.sideSwitchSec) || 5;
      return `на каждый бок (смена ${sw} сек)`;
    }
    if (ex.sideMode === 'timed_4_ways') return '4 направления';
    return '';
  }

  function getExerciseSideShort(ex) {
    if (!ex || !ex.sideMode) return '';
    if (ex.sideMode === 'per_leg') return 'на ногу';
    if (ex.sideMode === 'per_arm') return 'на руку';
    if (ex.sideMode === 'per_side') return 'на сторону';
    if (ex.sideMode === 'timed_both_sides') return 'оба бока';
    if (ex.sideMode === 'timed_4_ways') return '4 напр.';
    return '';
  }

  function formatSecRu(sec) {
    const s = Math.max(0, Math.round(Number(sec) || 0));
    if (s >= 60) {
      const m = Math.floor(s / 60);
      const r = s % 60;
      return r > 0 ? `${m} мин ${r} с` : `${m} мин`;
    }
    return `${s} сек`;
  }

  function getExerciseNormText(ex, level = 'experienced', sets = 0) {
    const lvlCfg = LEVEL_CONFIGS[level] || LEVEL_CONFIGS.experienced;
    const prefix = sets > 0 ? `${sets} подх. · ` : '';
    if (!ex) return `${prefix}${lvlCfg.reps}`;

    if (ex.isTimed) {
      const totalSec = getExerciseWorkSec(ex, level);
      if (ex.sideMode === 'timed_both_sides') {
        const perSide = Math.max(10, Math.round(totalSec / 2));
        const sw = Number(ex.sideSwitchSec) || 5;
        return `${prefix}⏱ по ${formatSecRu(perSide)}/бок (смена ${sw} с)`;
      }
      if (ex.sideMode === 'timed_4_ways') {
        return `${prefix}⏱ ${formatSecRu(totalSec)} (4 напр.)`;
      }
      return `${prefix}⏱ ${formatSecRu(totalSec)}`;
    }

    const sideLabel = getExerciseSideLabel(ex);
    if (sideLabel) {
      return `${prefix}по ${lvlCfg.reps.replace(/\s*повторени[яй]/i, '')} ${sideLabel}`;
    }
    return `${prefix}${lvlCfg.reps}`;
  }

  function estimateExerciseKcal(ex, opts = {}) {
    if (!ex) return 0;
    const level = opts.level || 'experienced';
    const sets = Math.max(0, Number(opts.sets) || 0);
    const completedSec = opts.completedSec !== undefined ? Math.max(0, Number(opts.completedSec) || 0) : null;
    const normalizedGender = opts.gender === 'female' ? 'female' : 'male';
    const normalizedStage = [1, 2, 3].includes(Number(opts.stage)) ? Number(opts.stage) : 1;
    const goal = GOALS[opts.goalId] || GOALS.toning;

    // Разный базовый расход для мужчин (1.0) и женщин (0.72)
    const genderKcalMult = normalizedGender === 'female' ? 0.72 : 1.0;
    // Для силовых упражнений учитываем объём повторений уровня и плотность цели
    const levelVolMult = level === 'beginner' ? 0.88 : (level === 'expert' ? 1.18 : 1.0);
    const goalPaceMult = 0.92 + ((goal.kcalMult || 1.0) - 0.9) * 0.45;
    const stageMult = 0.95 + (normalizedStage - 1) * 0.05;

    if (ex.isTimed) {
      const ratePerMin = Number(ex.kcalPerMin) || 8.0;
      const totalSec = completedSec !== null ? completedSec : sets * getExerciseWorkSec(ex, level);
      if (totalSec <= 0) return 0;
      return (totalSec / 60) * ratePerMin * genderKcalMult * stageMult;
    }

    if (sets <= 0) return 0;
    const basePerSet = Number(ex.kcalPerSet) || 7.5;
    return sets * basePerSet * levelVolMult * goalPaceMult * stageMult * genderKcalMult;
  }

  function getAlternativesForExercise(exId, inventory = [], contraindications = []) {
    const base = EXERCISES[exId];
    if (!base || !Array.isArray(base.alternatives)) return [];
    const invSet = new Set(Array.isArray(inventory) ? inventory : []);
    const contraSet = new Set(
      (Array.isArray(contraindications) ? contraindications : []).filter((x) => x && x !== 'none')
    );
    return base.alternatives
      .map((id) => EXERCISES[id])
      .filter(Boolean)
      .filter((ex) => {
        const gear = ex.gear || ['bodyweight'];
        const hasGear = gear.includes('bodyweight') || gear.some((g) => invSet.has(g));
        return hasGear && isExerciseAllowedByContra(ex, contraSet);
      })
      .slice(0, 2);
  }

  window.RitmCatalog = {
    GEAR_LABELS,
    CONTRAINDICATIONS,
    LEVEL_CONFIGS,
    GOALS,
    EXERCISES,
    WARMUP_STEPS,
    buildWorkoutForGoal,
    getExerciseGearText,
    getRecommendedWeightHint,
    getAlternativesForExercise,
    getExerciseWorkSec,
    getExerciseSideLabel,
    getExerciseSideShort,
    getExerciseNormText,
    estimateExerciseKcal
  };
})();