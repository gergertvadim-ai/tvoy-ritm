(function () {
  const GEAR_LABELS = {
    dumbbells_3_10: 'Гантели (3–10 кг)',
    barbell: 'Штанга / гриф',
    jump_rope: 'Скакалка',
    band: 'Фитнес-резинка',
    ankle_weights_1: 'Утяжелители 1 кг',
    bodyweight: 'Свой вес'
  };

  function makeStickSvg(pose, accentColor = '#C8FF00') {
    const c = accentColor;
    const base = `
      <svg viewBox="0 0 260 150" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="floorG" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stop-color="#C8FF00" stop-opacity="0.05"/>
            <stop offset="50%" stop-color="#C8FF00" stop-opacity="0.35"/>
            <stop offset="100%" stop-color="#FF5A36" stop-opacity="0.05"/>
          </linearGradient>
        </defs>
        <line x1="24" y1="132" x2="236" y2="132" stroke="url(#floorG)" stroke-width="3" stroke-linecap="round"/>
        ${pose}
      </svg>
    `;
    return base;
  }

  const EXERCISES = {
    goblet_squat: {
      id: 'goblet_squat',
      name: 'Гоблет-приседания с гантелью',
      gear: ['dumbbells_3_10'],
      fallback: 'bodyweight_squat',
      muscles: ['Квадрицепсы', 'Ягодичные', 'Мышцы кора'],
      rutubeUrl: 'https://rutube.ru/video/e1b8f5c4d2a94871b3c091a8f4d2e110/',
      tips: 'Держи гантель у груди, спина нейтральная, колени идут строго по направлению носков, пятки не отрываются от пола.',
      phases: [
        {
          caption: '1. Исходное положение: стопы чуть шире плеч, гантель прижата к груди.',
          svg: makeStickSvg(`
            <circle cx="130" cy="34" r="11" fill="none" stroke="#F5F7FA" stroke-width="3.5"/>
            <line x1="130" y1="45" x2="130" y2="84" stroke="#F5F7FA" stroke-width="4" stroke-linecap="round"/>
            <polyline points="130,54 114,66 124,66" fill="none" stroke="#C8FF00" stroke-width="3.5" stroke-linecap="round"/>
            <rect x="120" y="59" width="20" height="10" rx="3" fill="#FF5A36"/>
            <polyline points="130,84 114,108 112,130" fill="none" stroke="#F5F7FA" stroke-width="4" stroke-linecap="round"/>
            <polyline points="130,84 146,108 148,130" fill="none" stroke="#F5F7FA" stroke-width="4" stroke-linecap="round"/>
          `)
        },
        {
          caption: '2. Амплитуда вниз: отводим таз назад и опускаемся до параллели бёдер с полом.',
          svg: makeStickSvg(`
            <circle cx="122" cy="58" r="11" fill="none" stroke="#F5F7FA" stroke-width="3.5"/>
            <line x1="122" y1="69" x2="108" y2="102" stroke="#F5F7FA" stroke-width="4" stroke-linecap="round"/>
            <rect x="118" y="76" width="20" height="10" rx="3" fill="#FF5A36"/>
            <polyline points="108,102 142,102 146,130" fill="none" stroke="#C8FF00" stroke-width="4" stroke-linecap="round"/>
            <polyline points="108,102 134,106 136,130" fill="none" stroke="#F5F7FA" stroke-width="3.5" stroke-linecap="round"/>
            <path d="M 88 64 L 88 96" stroke="#FF5A36" stroke-width="2.5" stroke-dasharray="4 3"/>
          `)
        },
        {
          caption: '3. Фиксация и подъём: мощно толкаемся пятками вверх и прожимаем ягодицы.',
          svg: makeStickSvg(`
            <circle cx="130" cy="30" r="11" fill="none" stroke="#C8FF00" stroke-width="3.5"/>
            <line x1="130" y1="41" x2="130" y2="82" stroke="#C8FF00" stroke-width="4.5" stroke-linecap="round"/>
            <rect x="120" y="56" width="20" height="10" rx="3" fill="#FF5A36"/>
            <polyline points="130,82 115,107 113,130" fill="none" stroke="#F5F7FA" stroke-width="4" stroke-linecap="round"/>
            <polyline points="130,82 145,107 147,130" fill="none" stroke="#F5F7FA" stroke-width="4" stroke-linecap="round"/>
            <path d="M 172 98 L 172 58" stroke="#C8FF00" stroke-width="3" stroke-linecap="round"/>
            <polyline points="166,65 172,56 178,65" fill="none" stroke="#C8FF00" stroke-width="3" stroke-linecap="round"/>
          `)
        }
      ]
    },

    bodyweight_squat: {
      id: 'bodyweight_squat',
      name: 'Классические приседания с акцентом на темп',
      gear: ['bodyweight'],
      muscles: ['Квадрицепсы', 'Ягодичные', 'Задняя поверхность бедра'],
      rutubeUrl: 'https://rutube.ru/video/6a4f2d9c8e1b4032a7f15c82d9e40112/',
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
            <line x1="115" y1="76" x2="152" y2="76" stroke="#C8FF00" stroke-width="3.5" stroke-linecap="round"/>
            <polyline points="104,102 140,102 144,130" fill="none" stroke="#C8FF00" stroke-width="4"/>
          `)
        },
        {
          caption: '3. Фиксация наверху: полное выпрямление корпуса без завала поясницы.',
          svg: makeStickSvg(`
            <circle cx="130" cy="30" r="11" fill="none" stroke="#C8FF00" stroke-width="3.5"/>
            <line x1="130" y1="41" x2="130" y2="84" stroke="#C8FF00" stroke-width="4"/>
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
      rutubeUrl: 'https://rutube.ru/video/9c3e7a1b5d8f4201b6e49a73c1f82045/',
      tips: 'Движение начинается с отведения таза назад, колени чуть согнуты, снаряд скользит вдоль бёдер.',
      phases: [
        {
          caption: '1. Исходное положение: плечи расправлены, снаряд в опущенных руках у бёдер.',
          svg: makeStickSvg(`
            <circle cx="130" cy="32" r="11" fill="none" stroke="#F5F7FA" stroke-width="3.5"/>
            <line x1="130" y1="43" x2="130" y2="84" stroke="#F5F7FA" stroke-width="4"/>
            <line x1="130" y1="52" x2="130" y2="88" stroke="#C8FF00" stroke-width="3.5"/>
            <circle cx="130" cy="91" r="7" fill="#FF5A36"/>
            <line x1="130" y1="84" x2="124" y2="130" stroke="#F5F7FA" stroke-width="4"/>
            <line x1="130" y1="84" x2="136" y2="130" stroke="#F5F7FA" stroke-width="4"/>
          `)
        },
        {
          caption: '2. Наклон таза: спина прямая, снаряд опускается до середины голени, чувствуем растяжение.',
          svg: makeStickSvg(`
            <circle cx="156" cy="64" r="11" fill="none" stroke="#F5F7FA" stroke-width="3.5"/>
            <line x1="147" y1="70" x2="106" y2="86" stroke="#C8FF00" stroke-width="4.5" stroke-linecap="round"/>
            <line x1="142" y1="73" x2="142" y2="112" stroke="#F5F7FA" stroke-width="3.5"/>
            <circle cx="142" cy="115" r="7" fill="#FF5A36"/>
            <polyline points="106,86 116,108 118,130" fill="none" stroke="#F5F7FA" stroke-width="4"/>
          `)
        },
        {
          caption: '3. Фиксация наверху: возвращаем таз вперёд, спина остаётся собранной.',
          svg: makeStickSvg(`
            <circle cx="130" cy="30" r="11" fill="none" stroke="#C8FF00" stroke-width="3.5"/>
            <line x1="130" y1="41" x2="130" y2="84" stroke="#C8FF00" stroke-width="4"/>
            <circle cx="130" cy="90" r="7" fill="#FF5A36"/>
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
      rutubeUrl: 'https://rutube.ru/video/4b7d2e8a1c6f4912a8e35d19b7c43088/',
      tips: 'Локти касаются пола под углом ~45° к корпусу, в верхней точке не ударяй гантели друг о друга.',
      phases: [
        {
          caption: '1. Исходное положение: лопатки сведены на полу, локти упираются в коврик.',
          svg: makeStickSvg(`
            <circle cx="62" cy="116" r="10" fill="none" stroke="#F5F7FA" stroke-width="3.5"/>
            <line x1="72" y1="120" x2="146" y2="120" stroke="#F5F7FA" stroke-width="4.5" stroke-linecap="round"/>
            <polyline points="146,120 174,94 196,128" fill="none" stroke="#F5F7FA" stroke-width="4" stroke-linecap="round"/>
            <polyline points="92,120 82,128 82,104" fill="none" stroke="#C8FF00" stroke-width="3.5"/>
            <rect x="74" y="96" width="16" height="8" rx="3" fill="#FF5A36"/>
          `)
        },
        {
          caption: '2. Выжим вверх: мощно выжимаем гантели по дуге над центром груди.',
          svg: makeStickSvg(`
            <circle cx="62" cy="116" r="10" fill="none" stroke="#F5F7FA" stroke-width="3.5"/>
            <line x1="72" y1="120" x2="146" y2="120" stroke="#F5F7FA" stroke-width="4.5" stroke-linecap="round"/>
            <polyline points="146,120 174,94 196,128" fill="none" stroke="#F5F7FA" stroke-width="4"/>
            <line x1="92" y1="120" x2="92" y2="74" stroke="#C8FF00" stroke-width="4" stroke-linecap="round"/>
            <rect x="82" y="66" width="20" height="8" rx="3" fill="#FF5A36"/>
          `)
        },
        {
          caption: '3. Фиксация и плавный спуск: пауза вверху и подконтрольное опускание локтей.',
          svg: makeStickSvg(`
            <circle cx="62" cy="116" r="10" fill="none" stroke="#C8FF00" stroke-width="3.5"/>
            <line x1="72" y1="120" x2="146" y2="120" stroke="#F5F7FA" stroke-width="4.5"/>
            <polyline points="146,120 174,94 196,128" fill="none" stroke="#F5F7FA" stroke-width="4"/>
            <line x1="92" y1="120" x2="92" y2="70" stroke="#C8FF00" stroke-width="4"/>
            <rect x="82" y="62" width="20" height="8" rx="3" fill="#FF5A36"/>
            <path d="M 114 72 L 114 106" stroke="#FF5A36" stroke-width="2.5" stroke-dasharray="4 3"/>
          `)
        }
      ]
    },

    pushups: {
      id: 'pushups',
      name: 'Отжимания от пола с контролем корпуса',
      gear: ['bodyweight'],
      muscles: ['Грудные мышцы', 'Трицепсы', 'Передние дельты', 'Кор'],
      rutubeUrl: 'https://rutube.ru/video/7d1a9c3e5b2f4810c9d41e62a8b51209/',
      tips: 'Тело — прямая линия от макушки до пяток, не проваливай поясницу.',
      phases: [
        {
          caption: '1. Исходное положение: упор лёжа, кисти строго под плечами.',
          svg: makeStickSvg(`
            <circle cx="186" cy="74" r="10" fill="none" stroke="#F5F7FA" stroke-width="3.5"/>
            <line x1="176" y1="80" x2="72" y2="124" stroke="#F5F7FA" stroke-width="4.5" stroke-linecap="round"/>
            <line x1="168" y1="84" x2="168" y2="129" stroke="#C8FF00" stroke-width="4" stroke-linecap="round"/>
          `)
        },
        {
          caption: '2. Нижняя точка: опускаем грудь к полу, локти идут под 45° назад.',
          svg: makeStickSvg(`
            <circle cx="188" cy="104" r="10" fill="none" stroke="#F5F7FA" stroke-width="3.5"/>
            <line x1="178" y1="108" x2="72" y2="126" stroke="#F5F7FA" stroke-width="4.5" stroke-linecap="round"/>
            <polyline points="168,109 156,118 168,129" fill="none" stroke="#FF5A36" stroke-width="4" stroke-linecap="round"/>
          `)
        },
        {
          caption: '3. Фиксация вверху: выжимаем корпус обратно в жёсткую планку.',
          svg: makeStickSvg(`
            <circle cx="186" cy="72" r="10" fill="none" stroke="#C8FF00" stroke-width="3.5"/>
            <line x1="176" y1="78" x2="72" y2="124" stroke="#C8FF00" stroke-width="4.5" stroke-linecap="round"/>
            <line x1="168" y1="82" x2="168" y2="129" stroke="#C8FF00" stroke-width="4" stroke-linecap="round"/>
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
      rutubeUrl: 'https://rutube.ru/video/2f8c4e1a9b7d4513b8c29d41e7a63011/',
      tips: 'Тяни снаряд к поясу локтями назад, в верхней точке своди лопатки на 1 секунду.',
      phases: [
        {
          caption: '1. Исходное положение: наклон корпуса 45°, спина прямая, руки вытянуты вниз.',
          svg: makeStickSvg(`
            <circle cx="164" cy="54" r="10" fill="none" stroke="#F5F7FA" stroke-width="3.5"/>
            <line x1="156" y1="61" x2="112" y2="86" stroke="#F5F7FA" stroke-width="4.5" stroke-linecap="round"/>
            <polyline points="112,86 122,108 122,130" fill="none" stroke="#F5F7FA" stroke-width="4"/>
            <line x1="146" y1="68" x2="146" y2="106" stroke="#C8FF00" stroke-width="3.5"/>
            <rect x="138" y="104" width="16" height="8" rx="3" fill="#FF5A36"/>
          `)
        },
        {
          caption: '2. Тяга к поясу: ведём локти вверх вдоль корпуса, прожимая спину.',
          svg: makeStickSvg(`
            <circle cx="164" cy="54" r="10" fill="none" stroke="#F5F7FA" stroke-width="3.5"/>
            <line x1="156" y1="61" x2="112" y2="86" stroke="#F5F7FA" stroke-width="4.5"/>
            <polyline points="112,86 122,108 122,130" fill="none" stroke="#F5F7FA" stroke-width="4"/>
            <polyline points="146,68 128,54 126,80" fill="none" stroke="#C8FF00" stroke-width="4" stroke-linecap="round"/>
            <rect x="118" y="78" width="16" height="8" rx="3" fill="#FF5A36"/>
          `)
        },
        {
          caption: '3. Фиксация пика: пауза с приведёнными лопатками, затем плавный спуск.',
          svg: makeStickSvg(`
            <circle cx="164" cy="54" r="10" fill="none" stroke="#C8FF00" stroke-width="3.5"/>
            <line x1="156" y1="61" x2="112" y2="86" stroke="#C8FF00" stroke-width="4.5"/>
            <polyline points="112,86 122,108 122,130" fill="none" stroke="#F5F7FA" stroke-width="4"/>
            <polyline points="146,68 126,52 124,78" fill="none" stroke="#C8FF00" stroke-width="4"/>
            <rect x="116" y="76" width="16" height="8" rx="3" fill="#FF5A36"/>
          `)
        }
      ]
    },

    band_row: {
      id: 'band_row',
      name: 'Тяга фитнес-резинки сидя к поясу',
      gear: ['band'],
      muscles: ['Широчайшие мышцы спины', 'Средняя часть спины', 'Бицепсы'],
      rutubeUrl: 'https://rutube.ru/video/5c9a1d7e3f4b4621a2d84c91e5f72034/',
      tips: 'Зацепи резинку за стопы, держи грудь раскрытой и своди лопатки в конце тяги.',
      phases: [
        {
          caption: '1. Исходное положение: сидя с прямой спиной, резинка слегка натянута.',
          svg: makeStickSvg(`
            <circle cx="96" cy="64" r="10" fill="none" stroke="#F5F7FA" stroke-width="3.5"/>
            <line x1="96" y1="74" x2="96" y2="122" stroke="#F5F7FA" stroke-width="4.5"/>
            <line x1="96" y1="122" x2="178" y2="122" stroke="#F5F7FA" stroke-width="4.5"/>
            <line x1="96" y1="86" x2="144" y2="96" stroke="#C8FF00" stroke-width="3.5"/>
            <line x1="144" y1="96" x2="178" y2="118" stroke="#FF5A36" stroke-width="2.5" stroke-dasharray="4 3"/>
          `)
        },
        {
          caption: '2. Тяга на себя: локти уходят за линию спины.',
          svg: makeStickSvg(`
            <circle cx="96" cy="64" r="10" fill="none" stroke="#F5F7FA" stroke-width="3.5"/>
            <line x1="96" y1="74" x2="96" y2="122" stroke="#F5F7FA" stroke-width="4.5"/>
            <line x1="96" y1="122" x2="178" y2="122" stroke="#F5F7FA" stroke-width="4.5"/>
            <polyline points="96,86 76,96 102,104" fill="none" stroke="#C8FF00" stroke-width="4"/>
            <line x1="102" y1="104" x2="178" y2="118" stroke="#FF5A36" stroke-width="3"/>
          `)
        },
        {
          caption: '3. Фиксация: удерживаем натяжение 1–2 секунды.',
          svg: makeStickSvg(`
            <circle cx="96" cy="64" r="10" fill="none" stroke="#C8FF00" stroke-width="3.5"/>
            <line x1="96" y1="74" x2="96" y2="122" stroke="#C8FF00" stroke-width="4.5"/>
            <line x1="96" y1="122" x2="178" y2="122" stroke="#F5F7FA" stroke-width="4.5"/>
            <polyline points="96,86 74,96 100,104" fill="none" stroke="#C8FF00" stroke-width="4"/>
            <line x1="100" y1="104" x2="178" y2="118" stroke="#FF5A36" stroke-width="3.5"/>
          `)
        }
      ]
    },

    overhead_press: {
      id: 'overhead_press',
      name: 'Жим гантелей стоя над головой',
      gear: ['dumbbells_3_10'],
      fallback: 'pike_pushups',
      muscles: ['Передние и средние дельты', 'Трицепсы', 'Мышцы кора'],
      rutubeUrl: 'https://rutube.ru/video/8e2b6d4f1a9c4732b5e18c74d2a91056/',
      tips: 'Напряги пресс и ягодицы, чтобы поясница не прогибалась при выталкивании гантелей вверх.',
      phases: [
        {
          caption: '1. Исходное положение: гантели на уровне плеч, локти слегка выведены вперёд.',
          svg: makeStickSvg(`
            <circle cx="130" cy="34" r="10" fill="none" stroke="#F5F7FA" stroke-width="3.5"/>
            <line x1="130" y1="44" x2="130" y2="88" stroke="#F5F7FA" stroke-width="4"/>
            <polyline points="130,54 110,60 110,44" fill="none" stroke="#C8FF00" stroke-width="3.5"/>
            <polyline points="130,54 150,60 150,44" fill="none" stroke="#C8FF00" stroke-width="3.5"/>
            <rect x="102" y="38" width="16" height="7" rx="3" fill="#FF5A36"/>
            <rect x="142" y="38" width="16" height="7" rx="3" fill="#FF5A36"/>
            <line x1="130" y1="88" x2="120" y2="130" stroke="#F5F7FA" stroke-width="4"/>
            <line x1="130" y1="88" x2="140" y2="130" stroke="#F5F7FA" stroke-width="4"/>
          `)
        },
        {
          caption: '2. Фаза жима: выжимаем гантели вверх по вертикальной траектории.',
          svg: makeStickSvg(`
            <circle cx="130" cy="36" r="10" fill="none" stroke="#F5F7FA" stroke-width="3.5"/>
            <line x1="130" y1="46" x2="130" y2="88" stroke="#F5F7FA" stroke-width="4"/>
            <line x1="116" y1="54" x2="116" y2="18" stroke="#C8FF00" stroke-width="4" stroke-linecap="round"/>
            <line x1="144" y1="54" x2="144" y2="18" stroke="#C8FF00" stroke-width="4" stroke-linecap="round"/>
            <rect x="108" y="13" width="16" height="7" rx="3" fill="#FF5A36"/>
            <rect x="136" y="13" width="16" height="7" rx="3" fill="#FF5A36"/>
            <line x1="130" y1="88" x2="120" y2="130" stroke="#F5F7FA" stroke-width="4"/>
            <line x1="130" y1="88" x2="140" y2="130" stroke="#F5F7FA" stroke-width="4"/>
          `)
        },
        {
          caption: '3. Фиксация: бицепсы у ушей, корпус стабилизирован, плавный возврат к плечам.',
          svg: makeStickSvg(`
            <circle cx="130" cy="36" r="10" fill="none" stroke="#C8FF00" stroke-width="3.5"/>
            <line x1="130" y1="46" x2="130" y2="88" stroke="#C8FF00" stroke-width="4"/>
            <line x1="118" y1="54" x2="118" y2="16" stroke="#C8FF00" stroke-width="4"/>
            <line x1="142" y1="54" x2="142" y2="16" stroke="#C8FF00" stroke-width="4"/>
            <rect x="110" y="11" width="16" height="7" rx="3" fill="#FF5A36"/>
            <rect x="134" y="11" width="16" height="7" rx="3" fill="#FF5A36"/>
            <line x1="130" y1="88" x2="120" y2="130" stroke="#F5F7FA" stroke-width="4"/>
            <line x1="130" y1="88" x2="140" y2="130" stroke="#F5F7FA" stroke-width="4"/>
          `)
        }
      ]
    },

    jump_rope_intervals: {
      id: 'jump_rope_intervals',
      name: 'Интервальные прыжки на скакалке',
      gear: ['jump_rope'],
      fallback: 'jumping_jacks',
      muscles: ['Икроножные', 'Сердечно-сосудистая система', 'Плечи и предплечья'],
      rutubeUrl: 'https://rutube.ru/video/3a9f7c2e4b1d4941a6c38e52d9b71077/',
      tips: 'Прыгай невысоко (2–3 см от пола) на передней части стопы, вращай скакалку кистями, а не плечами.',
      phases: [
        {
          caption: '1. Исходное положение: локти прижаты к корпусу, кисти чуть впереди таза.',
          svg: makeStickSvg(`
            <circle cx="130" cy="34" r="10" fill="none" stroke="#F5F7FA" stroke-width="3.5"/>
            <line x1="130" y1="44" x2="130" y2="88" stroke="#F5F7FA" stroke-width="4"/>
            <polyline points="130,54 114,72 104,76" fill="none" stroke="#C8FF00" stroke-width="3.5"/>
            <polyline points="130,54 146,72 156,76" fill="none" stroke="#C8FF00" stroke-width="3.5"/>
            <line x1="130" y1="88" x2="125" y2="130" stroke="#F5F7FA" stroke-width="4"/>
            <line x1="130" y1="88" x2="135" y2="130" stroke="#F5F7FA" stroke-width="4"/>
          `)
        },
        {
          caption: '2. Фаза прыжка: лёгкий отрыв на носках, дуга скакалки проходит под стопами.',
          svg: makeStickSvg(`
            <circle cx="130" cy="24" r="10" fill="none" stroke="#C8FF00" stroke-width="3.5"/>
            <line x1="130" y1="34" x2="130" y2="78" stroke="#F5F7FA" stroke-width="4"/>
            <line x1="130" y1="78" x2="125" y2="116" stroke="#F5F7FA" stroke-width="4"/>
            <line x1="130" y1="78" x2="135" y2="116" stroke="#F5F7FA" stroke-width="4"/>
            <path d="M 102 68 Q 130 144 158 68" fill="none" stroke="#FF5A36" stroke-width="2.5"/>
          `)
        },
        {
          caption: '3. Мягкое приземление: пружиним в голеностопе, сохраняя ровный ритм.',
          svg: makeStickSvg(`
            <circle cx="130" cy="32" r="10" fill="none" stroke="#F5F7FA" stroke-width="3.5"/>
            <line x1="130" y1="42" x2="130" y2="86" stroke="#C8FF00" stroke-width="4"/>
            <polyline points="130,86 123,108 125,129" fill="none" stroke="#F5F7FA" stroke-width="4"/>
            <polyline points="130,86 137,108 135,129" fill="none" stroke="#F5F7FA" stroke-width="4"/>
            <path d="M 102 68 Q 130 10 158 68" fill="none" stroke="#FF5A36" stroke-width="2" stroke-dasharray="4 3"/>
          `)
        }
      ]
    },

    jumping_jacks: {
      id: 'jumping_jacks',
      name: 'Джампинг Джек (прыжки с разведением рук)',
      gear: ['bodyweight'],
      muscles: ['Икроножные', 'Дельты', 'Кардио-выносливость'],
      rutubeUrl: 'https://rutube.ru/video/1d4e8b2c6a9f4052b7c31d84e2f91099/',
      tips: 'Приземляйся мягко на носки, дыши ритмично без задержки.',
      phases: [
        {
          caption: '1. Исходное положение: ноги вместе, руки вдоль корпуса.',
          svg: makeStickSvg(`
            <circle cx="130" cy="34" r="10" fill="none" stroke="#F5F7FA" stroke-width="3.5"/>
            <line x1="130" y1="44" x2="130" y2="88" stroke="#F5F7FA" stroke-width="4"/>
            <line x1="130" y1="88" x2="126" y2="130" stroke="#F5F7FA" stroke-width="4"/>
            <line x1="130" y1="88" x2="134" y2="130" stroke="#F5F7FA" stroke-width="4"/>
          `)
        },
        {
          caption: '2. Раскрытие в прыжке: ноги врозь, хлопок или сведение рук над головой.',
          svg: makeStickSvg(`
            <circle cx="130" cy="30" r="10" fill="none" stroke="#C8FF00" stroke-width="3.5"/>
            <line x1="130" y1="40" x2="130" y2="84" stroke="#F5F7FA" stroke-width="4"/>
            <line x1="130" y1="50" x2="104" y2="20" stroke="#C8FF00" stroke-width="4" stroke-linecap="round"/>
            <line x1="130" y1="50" x2="156" y2="20" stroke="#C8FF00" stroke-width="4" stroke-linecap="round"/>
            <line x1="130" y1="84" x2="106" y2="128" stroke="#F5F7FA" stroke-width="4"/>
            <line x1="130" y1="84" x2="154" y2="128" stroke="#F5F7FA" stroke-width="4"/>
          `)
        },
        {
          caption: '3. Возврат в стойку: мгновенно переходим в следующий цикл.',
          svg: makeStickSvg(`
            <circle cx="130" cy="34" r="10" fill="none" stroke="#F5F7FA" stroke-width="3.5"/>
            <line x1="130" y1="44" x2="130" y2="88" stroke="#C8FF00" stroke-width="4"/>
            <line x1="130" y1="88" x2="126" y2="130" stroke="#F5F7FA" stroke-width="4"/>
            <line x1="130" y1="88" x2="134" y2="130" stroke="#F5F7FA" stroke-width="4"/>
          `)
        }
      ]
    },

    plank_ankle_taps: {
      id: 'plank_ankle_taps',
      name: 'Динамическая планка с утяжелителями / касаниями',
      gear: ['ankle_weights_1', 'bodyweight'],
      muscles: ['Прямая и поперечная мышцы живота', 'Косые мышцы кора', 'Стабилизаторы плеч'],
      rutubeUrl: 'https://rutube.ru/video/6f2a9d4c8e1b4162a9c45d71b3e82012/',
      tips: 'Таз не раскачивается из стороны в сторону, пресс постоянно в лёгком тонусе.',
      phases: [
        {
          caption: '1. Исходное положение: высокая планка, ладони под плечами, утяжелители на голени.',
          svg: makeStickSvg(`
            <circle cx="186" cy="74" r="10" fill="none" stroke="#F5F7FA" stroke-width="3.5"/>
            <line x1="176" y1="80" x2="72" y2="124" stroke="#F5F7FA" stroke-width="4.5"/>
            <line x1="168" y1="84" x2="168" y2="129" stroke="#C8FF00" stroke-width="4"/>
            <rect x="74" y="116" width="12" height="8" rx="2" fill="#FF5A36"/>
          `)
        },
        {
          caption: '2. Подъём ноги / касание: плавно отрываем ногу с утяжелителем на 15–20 см.',
          svg: makeStickSvg(`
            <circle cx="186" cy="74" r="10" fill="none" stroke="#F5F7FA" stroke-width="3.5"/>
            <line x1="176" y1="80" x2="118" y2="104" stroke="#F5F7FA" stroke-width="4.5"/>
            <line x1="118" y1="104" x2="72" y2="126" stroke="#F5F7FA" stroke-width="4"/>
            <line x1="118" y1="104" x2="68" y2="96" stroke="#C8FF00" stroke-width="4"/>
            <rect x="64" y="91" width="12" height="8" rx="2" fill="#FF5A36"/>
            <line x1="168" y1="84" x2="168" y2="129" stroke="#C8FF00" stroke-width="4"/>
          `)
        },
        {
          caption: '3. Фиксация и смена стороны: удерживаем баланс корпуса без прогиба в пояснице.',
          svg: makeStickSvg(`
            <circle cx="186" cy="74" r="10" fill="none" stroke="#C8FF00" stroke-width="3.5"/>
            <line x1="176" y1="80" x2="72" y2="124" stroke="#C8FF00" stroke-width="4.5"/>
            <line x1="168" y1="84" x2="168" y2="129" stroke="#C8FF00" stroke-width="4"/>
            <rect x="74" y="116" width="12" height="8" rx="2" fill="#FF5A36"/>
          `)
        }
      ]
    },

    glute_bridge: {
      id: 'glute_bridge',
      name: 'Ягодичный мост с резинкой или гантелью',
      gear: ['band', 'dumbbells_3_10', 'bodyweight'],
      muscles: ['Большие и средние ягодичные', 'Задняя поверхность бедра', 'Кор'],
      rutubeUrl: 'https://rutube.ru/video/9d4b2a7e6c1f4273b8d52e91c4a73065/',
      tips: 'В верхней точке подкрути таз и не переразгибай поясницу, растягивай резинку коленями в стороны.',
      phases: [
        {
          caption: '1. Исходное положение: лёжа на спине, стопы на ширине плеч, резинка выше колен.',
          svg: makeStickSvg(`
            <circle cx="58" cy="118" r="10" fill="none" stroke="#F5F7FA" stroke-width="3.5"/>
            <line x1="68" y1="122" x2="134" y2="122" stroke="#F5F7FA" stroke-width="4.5"/>
            <polyline points="134,122 162,92 186,128" fill="none" stroke="#F5F7FA" stroke-width="4"/>
            <rect x="152" y="96" width="14" height="6" rx="2" fill="#FF5A36"/>
          `)
        },
        {
          caption: '2. Подъём таза: выталкиваем таз в одну линию с корпусом и бёдрами.',
          svg: makeStickSvg(`
            <circle cx="58" cy="118" r="10" fill="none" stroke="#F5F7FA" stroke-width="3.5"/>
            <line x1="68" y1="122" x2="156" y2="88" stroke="#C8FF00" stroke-width="4.5" stroke-linecap="round"/>
            <line x1="156" y1="88" x2="186" y2="128" stroke="#F5F7FA" stroke-width="4"/>
            <rect x="148" y="88" width="14" height="6" rx="2" fill="#FF5A36"/>
          `)
        },
        {
          caption: '3. Пиковая фиксация: пауза 2 секунды с максимальным прожимом ягодиц.',
          svg: makeStickSvg(`
            <circle cx="58" cy="118" r="10" fill="none" stroke="#C8FF00" stroke-width="3.5"/>
            <line x1="68" y1="122" x2="158" y2="86" stroke="#C8FF00" stroke-width="5" stroke-linecap="round"/>
            <line x1="158" y1="86" x2="186" y2="128" stroke="#C8FF00" stroke-width="4"/>
            <rect x="150" y="86" width="14" height="6" rx="2" fill="#FF5A36"/>
          `)
        }
      ]
    },

    lunges_dumbbells: {
      id: 'lunges_dumbbells',
      name: 'Выпады назад с гантелями',
      gear: ['dumbbells_3_10'],
      fallback: 'bodyweight_squat',
      muscles: ['Ягодичные', 'Квадрицепсы', 'Стабилизаторы таза'],
      rutubeUrl: 'https://rutube.ru/video/3e7c1b9a4d2f4384a5c61e82b9d41022/',
      tips: 'Шаг назад комфортной длины, в нижней точке углы в обоих коленях близки к 90°.',
      phases: [
        {
          caption: '1. Исходное положение: стойка прямо, гантели в опущенных руках по бокам.',
          svg: makeStickSvg(`
            <circle cx="130" cy="34" r="10" fill="none" stroke="#F5F7FA" stroke-width="3.5"/>
            <line x1="130" y1="44" x2="130" y2="86" stroke="#F5F7FA" stroke-width="4"/>
            <line x1="122" y1="54" x2="118" y2="92" stroke="#C8FF00" stroke-width="3.5"/>
            <rect x="112" y="90" width="12" height="7" rx="2" fill="#FF5A36"/>
            <line x1="130" y1="86" x2="126" y2="130" stroke="#F5F7FA" stroke-width="4"/>
            <line x1="130" y1="86" x2="134" y2="130" stroke="#F5F7FA" stroke-width="4"/>
          `)
        },
        {
          caption: '2. Шаг назад и опускание: колено задней ноги почти касается пола.',
          svg: makeStickSvg(`
            <circle cx="136" cy="52" r="10" fill="none" stroke="#F5F7FA" stroke-width="3.5"/>
            <line x1="136" y1="62" x2="132" y2="98" stroke="#F5F7FA" stroke-width="4"/>
            <polyline points="132,98 164,98 166,130" fill="none" stroke="#C8FF00" stroke-width="4"/>
            <polyline points="132,98 106,124 88,120" fill="none" stroke="#F5F7FA" stroke-width="4"/>
            <rect x="126" y="96" width="12" height="7" rx="2" fill="#FF5A36"/>
          `)
        },
        {
          caption: '3. Фиксация и возврат: мощный подъём через пятку передней ноги.',
          svg: makeStickSvg(`
            <circle cx="130" cy="32" r="10" fill="none" stroke="#C8FF00" stroke-width="3.5"/>
            <line x1="130" y1="42" x2="130" y2="86" stroke="#C8FF00" stroke-width="4"/>
            <line x1="130" y1="86" x2="126" y2="130" stroke="#F5F7FA" stroke-width="4"/>
            <line x1="130" y1="86" x2="134" y2="130" stroke="#F5F7FA" stroke-width="4"/>
          `)
        }
      ]
    }
  };

  // Блок разминки (5 минут)
  const WARMUP_STEPS = [
    {
      id: 'warmup_neck_shoulders',
      name: 'Суставная разминка: плечи и грудной отдел',
      durationSec: 60,
      muscles: ['Плечевой пояс', 'Грудной отдел', 'Шея'],
      rutubeUrl: 'https://rutube.ru/video/4d9a2c7e1b5f4495a8c72e91d3b61044/',
      tips: 'Плавные круговые вращения плечами назад и вперёд без резких рывков.',
      phases: EXERCISES.overhead_press.phases
    },
    {
      id: 'warmup_hips_squat',
      name: 'Мобилизация тазобедренных суставов и присед без веса',
      durationSec: 90,
      muscles: ['Тазобедренные суставы', 'Квадрицепсы', 'Ягодицы'],
      rutubeUrl: 'https://rutube.ru/video/6a4f2d9c8e1b4032a7f15c82d9e40112/',
      tips: 'Мягкие приседания с паузой внизу для разогрева коленей и таза.',
      phases: EXERCISES.bodyweight_squat.phases
    },
    {
      id: 'warmup_hinge',
      name: 'Наклоны «Доброе утро» для разогрева спины и бицепса бедра',
      durationSec: 75,
      muscles: ['Задняя поверхность бедра', 'Разгибатели спины'],
      rutubeUrl: 'https://rutube.ru/video/9c3e7a1b5d8f4201b6e49a73c1f82045/',
      tips: 'Отводим таз назад с прямой спиной, чувствуем лёгкое натяжение.',
      phases: EXERCISES.romanian_deadlift.phases
    },
    {
      id: 'warmup_cardio',
      name: 'Пульсовой разгон: лёгкие прыжки или скакалка',
      durationSec: 75,
      muscles: ['Икроножные', 'Сердечно-сосудистая система', 'Весь корпус'],
      rutubeUrl: 'https://rutube.ru/video/1d4e8b2c6a9f4052b7c31d84e2f91099/',
      tips: 'Лёгкий темп для выхода на рабочий пульс перед первым подходом.',
      phases: EXERCISES.jumping_jacks.phases
    }
  ];

  // 3 ЭТАПА × 2 ДНЯ (A и B)
  const STAGE_PROGRAMS = {
    1: {
      name: 'Этап 1 · База и постановка ритма',
      days: [
        {
          id: 's1_day_a',
          title: 'День А · Ноги, грудь и кор',
          musclesSummary: ['Квадрицепсы', 'Ягодичные', 'Грудные мышцы', 'Трицепсы', 'Мышцы кора'],
          exercises: ['goblet_squat', 'floor_press', 'glute_bridge', 'jump_rope_intervals', 'plank_ankle_taps']
        },
        {
          id: 's1_day_b',
          title: 'День Б · Спина, задняя цепь и плечи',
          musclesSummary: ['Широчайшие мышцы спины', 'Задняя поверхность бедра', 'Дельты', 'Ягодичные'],
          exercises: ['romanian_deadlift', 'bent_over_row', 'overhead_press', 'lunges_dumbbells', 'jumping_jacks']
        }
      ]
    },
    2: {
      name: 'Этап 2 · Объём и контроль темпа',
      days: [
        {
          id: 's2_day_a',
          title: 'День А · Силовой объём низа и жимы',
          musclesSummary: ['Квадрицепсы', 'Ягодичные', 'Грудные мышцы', 'Передние дельты', 'Кор'],
          exercises: ['goblet_squat', 'lunges_dumbbells', 'floor_press', 'overhead_press', 'plank_ankle_taps']
        },
        {
          id: 's2_day_b',
          title: 'День Б · Тяговый баланс и выносливость',
          musclesSummary: ['Широчайшие мышцы спины', 'Бицепсы бедра', 'Ягодичные', 'Кардио-выносливость'],
          exercises: ['romanian_deadlift', 'bent_over_row', 'band_row', 'glute_bridge', 'jump_rope_intervals']
        }
      ]
    },
    3: {
      name: 'Этап 3 · Плотность, суперсеты и драйв',
      days: [
        {
          id: 's3_day_a',
          title: 'День А · Метаболический тонус всего тела',
          musclesSummary: ['Всё тело (Full Body)', 'Квадрицепсы', 'Грудные', 'Спина', 'Высокий расход ккал'],
          exercises: ['goblet_squat', 'pushups', 'bent_over_row', 'glute_bridge', 'jump_rope_intervals', 'plank_ankle_taps']
        },
        {
          id: 's3_day_b',
          title: 'День Б · Атлетизм, баланс и рельеф',
          musclesSummary: ['Ягодичные', 'Задняя цепь', 'Дельты', 'Мышцы кора', 'Выносливость'],
          exercises: ['romanian_deadlift', 'lunges_dumbbells', 'overhead_press', 'band_row', 'jumping_jacks', 'plank_ankle_taps']
        }
      ]
    }
  };

  // Настройки 3 уровней сложности
  const LEVEL_CONFIGS = {
    beginner: {
      label: 'Новичок',
      hint: 'Комфортный вход и техника',
      sets: 3,
      reps: '10–12 повторений',
      workSec: 35,
      restMultiplier: 1.15,
      kcalPerExercise: 42
    },
    experienced: {
      label: 'Опытный',
      hint: 'Оптимальный баланс силы и темпа',
      sets: 4,
      reps: '12–15 повторений',
      workSec: 45,
      restMultiplier: 1.0,
      kcalPerExercise: 56
    },
    expert: {
      label: 'Эксперт',
      hint: 'Высокая плотность и максимум отдачи',
      sets: 4,
      reps: '15–18 повторений',
      workSec: 60,
      restMultiplier: 0.8,
      kcalPerExercise: 72
    }
  };

  // Умная фильтрация упражнения под инвентарь профиля
  function resolveExerciseForInventory(exId, inventory) {
    const inv = Array.isArray(inventory) ? inventory : [];
    let ex = EXERCISES[exId];
    if (!ex) return null;

    const hasGear = ex.gear.includes('bodyweight') || ex.gear.some((g) => inv.includes(g));
    if (!hasGear && ex.fallback && EXERCISES[ex.fallback]) {
      ex = EXERCISES[ex.fallback];
    }
    return ex;
  }

  window.RitmCatalog = {
    GEAR_LABELS,
    EXERCISES,
    WARMUP_STEPS,
    STAGE_PROGRAMS,
    LEVEL_CONFIGS,
    resolveExerciseForInventory
  };
})();
