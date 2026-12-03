// Перерисованные наглядные схемы упражнений (старт/финиш + стрелки движения) и ссылки на видеоуроки
window.EXERCISE_MEDIA = {
  warmup_joints: {
    videoUrl: "https://www.youtube.com/results?search_query=%D1%81%D1%83%D1%81%D1%82%D0%B0%D0%B2%D0%BD%D0%B0%D1%8F+%D1%80%D0%B0%D0%B7%D0%BC%D0%B8%D0%BD%D0%BA%D0%B0+%D0%BF%D0%B5%D1%80%D0%B5%D0%B4+%D1%82%D1%80%D0%B5%D0%BD%D0%B8%D1%80%D0%BE%D0%B2%D0%BA%D0%BE%D0%B9+%D1%82%D0%B5%D1%85%D0%BD%D0%B8%D0%BA%D0%B0",
    svg: `<svg viewBox="0 0 280 170" fill="none" xmlns="http://www.w3.org/2000/svg">
      <line x1="30" y1="152" x2="250" y2="152" stroke="#3a3a40" stroke-width="2"/>
      <!-- Корпус -->
      <circle cx="140" cy="34" r="12" stroke="#fff" stroke-width="3"/>
      <line x1="140" y1="46" x2="140" y2="100" stroke="#fff" stroke-width="3.5" stroke-linecap="round"/>
      <line x1="140" y1="100" x2="118" y2="150" stroke="#fff" stroke-width="3.5" stroke-linecap="round"/>
      <line x1="140" y1="100" x2="162" y2="150" stroke="#fff" stroke-width="3.5" stroke-linecap="round"/>
      <!-- Руки и дуги вращения -->
      <line x1="94" y1="66" x2="186" y2="66" stroke="#fff" stroke-width="3" stroke-linecap="round"/>
      <circle cx="94" cy="66" r="14" stroke="var(--accent)" stroke-width="2" stroke-dasharray="4 3"/>
      <circle cx="186" cy="66" r="14" stroke="var(--accent)" stroke-width="2" stroke-dasharray="4 3"/>
      <ellipse cx="140" cy="96" rx="28" ry="9" stroke="#38bdf8" stroke-width="2" stroke-dasharray="4 3"/>
      <text x="140" y="165" fill="#98989f" font-size="10" text-anchor="middle">Плавные круги: плечи → таз → колени</text>
    </svg>`
  },
  jump_rope: {
    videoUrl: "https://www.youtube.com/results?search_query=%D0%BA%D0%B0%D0%BA+%D0%BF%D1%80%D0%B0%D0%B2%D0%B8%D0%BB%D1%8C%D0%BD%D0%BE+%D0%BF%D1%80%D1%8B%D0%B3%D0%B0%D1%82%D1%8C+%D0%BD%D0%B0+%D1%81%D0%BA%D0%B0%D0%BA%D0%B0%D0%BB%D0%BA%D0%B5+%D1%82%D0%B5%D1%85%D0%BD%D0%B8%D0%BA%D0%B0",
    svg: `<svg viewBox="0 0 280 170" fill="none" xmlns="http://www.w3.org/2000/svg">
      <line x1="30" y1="150" x2="250" y2="150" stroke="#3a3a40" stroke-width="2"/>
      <circle cx="140" cy="34" r="11" stroke="#fff" stroke-width="3"/>
      <line x1="140" y1="45" x2="140" y2="92" stroke="#fff" stroke-width="3.5" stroke-linecap="round"/>
      <path d="M140 92L126 136M140 92L154 136" stroke="#fff" stroke-width="3.5" stroke-linecap="round"/>
      <path d="M140 58L110 76M140 58L170 76" stroke="#fff" stroke-width="3" stroke-linecap="round"/>
      <path d="M110 76C72 115 95 147 140 147C185 147 208 115 170 76" stroke="var(--accent)" stroke-width="2.5" stroke-dasharray="5 3"/>
      <path d="M140 146V134M135 139L140 134L145 139" stroke="#38bdf8" stroke-width="2.5" stroke-linecap="round"/>
      <text x="140" y="165" fill="#98989f" font-size="10" text-anchor="middle">Прыжок 2–3 см на носках, вращение кистями</text>
    </svg>`
  },
  cat_cow: {
    videoUrl: "https://www.youtube.com/results?search_query=%D1%83%D0%BF%D1%80%D0%B0%D0%B6%D0%BD%D0%B5%D0%BD%D0%B8%D0%B5+%D0%BA%D0%BE%D1%88%D0%BA%D0%B0+%D0%BA%D0%BE%D1%80%D0%BE%D0%B2%D0%B0+%D1%82%D0%B5%D1%85%D0%BD%D0%B8%D0%BA%D0%B0",
    svg: `<svg viewBox="0 0 280 170" fill="none" xmlns="http://www.w3.org/2000/svg">
      <line x1="30" y1="142" x2="250" y2="142" stroke="#3a3a40" stroke-width="2"/>
      <circle cx="76" cy="82" r="10" stroke="#fff" stroke-width="3"/>
      <line x1="92" y1="86" x2="92" y2="140" stroke="#fff" stroke-width="3.5" stroke-linecap="round"/>
      <path d="M186 86V122H214" stroke="#fff" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>
      <!-- Дуга вверх (выдох) и вниз (вдох) -->
      <path d="M92 86C124 58 154 58 186 86" stroke="var(--accent)" stroke-width="3.5" stroke-linecap="round"/>
      <path d="M92 86C124 108 154 108 186 86" stroke="#38bdf8" stroke-width="2.5" stroke-dasharray="4 3" stroke-linecap="round"/>
      <text x="140" y="160" fill="#98989f" font-size="10" text-anchor="middle">Вверх — округление спины, вниз — мягкий прогиб</text>
    </svg>`
  },
  squat: {
    videoUrl: "https://www.youtube.com/results?search_query=%D0%BF%D1%80%D0%B8%D1%81%D0%B5%D0%B4%D0%B0%D0%BD%D0%B8%D1%8F+%D1%81+%D0%B3%D0%B0%D0%BD%D1%82%D0%B5%D0%BB%D1%8F%D0%BC%D0%B8+%D1%82%D0%B5%D1%85%D0%BD%D0%B8%D0%BA%D0%B0+%D0%B2%D1%8B%D0%BF%D0%BE%D0%BB%D0%BD%D0%B5%D0%BD%D0%B8%D1%8F",
    svg: `<svg viewBox="0 0 280 170" fill="none" xmlns="http://www.w3.org/2000/svg">
      <line x1="30" y1="148" x2="250" y2="148" stroke="#3a3a40" stroke-width="2"/>
      <!-- Фаза 1: Старт (пунктир) -->
      <circle cx="82" cy="34" r="9" stroke="#636366" stroke-width="2" stroke-dasharray="3 3"/>
      <path d="M82 43V94L76 146" stroke="#636366" stroke-width="2" stroke-dasharray="3 3"/>
      <!-- Фаза 2: Нижняя точка приседа -->
      <circle cx="176" cy="58" r="11" stroke="#fff" stroke-width="3"/>
      <path d="M174 69L150 106L194 112L186 146" stroke="#fff" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M172 78L198 86" stroke="#fff" stroke-width="3" stroke-linecap="round"/>
      <rect x="192" y="79" width="16" height="10" rx="3" fill="var(--accent)"/>
      <!-- Стрелка движения -->
      <path d="M115 62H142M136 57L142 62L136 67" stroke="var(--accent)" stroke-width="2.5" stroke-linecap="round"/>
      <text x="140" y="164" fill="#98989f" font-size="10" text-anchor="middle">Таз назад, спина прямая, колени по носкам</text>
    </svg>`
  },
  plie_squat: {
    videoUrl: "https://www.youtube.com/results?search_query=%D0%BF%D1%80%D0%B8%D1%81%D0%B5%D0%B4%D0%B0%D0%BD%D0%B8%D1%8F+%D0%BF%D0%BB%D0%B8%D0%B5+%D1%81+%D0%B3%D0%B0%D0%BD%D1%82%D0%B5%D0%BB%D1%8C%D1%8E+%D1%82%D0%B5%D1%85%D0%BD%D0%B8%D0%BA%D0%B0",
    svg: `<svg viewBox="0 0 280 170" fill="none" xmlns="http://www.w3.org/2000/svg">
      <line x1="30" y1="148" x2="250" y2="148" stroke="#3a3a40" stroke-width="2"/>
      <!-- Фронтальная проекция широкой постановки -->
      <circle cx="140" cy="46" r="11" stroke="#fff" stroke-width="3"/>
      <line x1="140" y1="57" x2="140" y2="104" stroke="#fff" stroke-width="3.5" stroke-linecap="round"/>
      <path d="M140 104L104 114L96 146M140 104L176 114L184 146" stroke="#fff" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>
      <line x1="140" y1="70" x2="140" y2="116" stroke="#fff" stroke-width="3" stroke-linecap="round"/>
      <rect x="131" y="114" width="18" height="12" rx="3" fill="var(--accent)"/>
      <path d="M104 102L90 102M176 102L190 102" stroke="#38bdf8" stroke-width="2" stroke-linecap="round"/>
      <text x="140" y="164" fill="#98989f" font-size="10" text-anchor="middle">Широкая стойка, носки и колени в стороны</text>
    </svg>`
  },
  glute_bridge: {
    videoUrl: "https://www.youtube.com/results?search_query=%D1%8F%D0%B3%D0%BE%D0%B4%D0%B8%D1%87%D0%BD%D1%8B%D0%B9+%D0%BC%D0%BE%D1%81%D1%82%D0%B8%D0%BA+%D1%81+%D0%B3%D0%B0%D0%BD%D1%82%D0%B5%D0%BB%D1%8C%D1%8E+%D1%82%D0%B5%D1%85%D0%BD%D0%B8%D0%BA%D0%B0",
    svg: `<svg viewBox="0 0 280 170" fill="none" xmlns="http://www.w3.org/2000/svg">
      <line x1="25" y1="142" x2="255" y2="142" stroke="#3a3a40" stroke-width="2"/>
      <!-- Нижнее положение пунктиром -->
      <line x1="78" y1="138" x2="152" y2="138" stroke="#636366" stroke-width="2" stroke-dasharray="4 3"/>
      <!-- Верхнее положение -->
      <circle cx="66" cy="128" r="10" stroke="#fff" stroke-width="3"/>
      <path d="M78 136L146 92L192 96L202 140" stroke="#fff" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>
      <rect x="134" y="80" width="24" height="11" rx="3" fill="var(--accent)"/>
      <path d="M146 128V104M141 110L146 104L151 110" stroke="#38bdf8" stroke-width="2.5" stroke-linecap="round"/>
      <text x="140" y="160" fill="#98989f" font-size="10" text-anchor="middle">Толчок пятками, пауза 1 сек в верхней точке</text>
    </svg>`
  },
  bent_row: {
    videoUrl: "https://www.youtube.com/results?search_query=%D1%82%D1%8F%D0%B3%D0%B0+%D0%B3%D0%B0%D0%BD%D1%82%D0%B5%D0%BB%D0%B5%D0%B9+%D0%B2+%D0%BD%D0%B0%D0%BA%D0%BB%D0%BE%D0%BD%D0%B5+%D0%BA+%D0%BF%D0%BE%D1%8F%D1%81%D1%83+%D1%82%D0%B5%D1%85%D0%BD%D0%B8%D0%BA%D0%B0",
    svg: `<svg viewBox="0 0 280 170" fill="none" xmlns="http://www.w3.org/2000/svg">
      <line x1="30" y1="148" x2="250" y2="148" stroke="#3a3a40" stroke-width="2"/>
      <circle cx="182" cy="58" r="11" stroke="#fff" stroke-width="3"/>
      <path d="M172 64L116 86L108 118L118 146" stroke="#fff" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>
      <!-- Нижняя рука пунктир -->
      <line x1="158" y1="70" x2="154" y2="122" stroke="#636366" stroke-width="2" stroke-dasharray="3 3"/>
      <!-- Верхняя фаза тяги -->
      <path d="M158 70L138 52L146 92" stroke="var(--accent)" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>
      <rect x="138" y="90" width="20" height="10" rx="3" fill="var(--accent)"/>
      <text x="140" y="164" fill="#98989f" font-size="10" text-anchor="middle">Спина ровная, тянем локти вдоль корпуса к поясу</text>
    </svg>`
  },
  floor_press: {
    videoUrl: "https://www.youtube.com/results?search_query=%D0%B6%D0%B8%D0%BC+%D0%B3%D0%B0%D0%BD%D1%82%D0%B5%D0%BB%D0%B5%D0%B9+%D0%BB%D0%B5%D0%B6%D0%B0+%D0%BD%D0%B0+%D0%BF%D0%BE%D0%BB%D1%83+%D1%82%D0%B5%D1%85%D0%BD%D0%B8%D0%BA%D0%B0",
    svg: `<svg viewBox="0 0 280 170" fill="none" xmlns="http://www.w3.org/2000/svg">
      <line x1="25" y1="140" x2="255" y2="140" stroke="#3a3a40" stroke-width="2"/>
      <circle cx="68" cy="126" r="10" stroke="#fff" stroke-width="3"/>
      <path d="M80 134H154L184 98L208 136" stroke="#fff" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>
      <line x1="112" y1="134" x2="112" y2="74" stroke="#fff" stroke-width="3.5" stroke-linecap="round"/>
      <rect x="100" y="65" width="24" height="10" rx="3" fill="var(--accent)"/>
      <path d="M132 108V76M127 82L132 76L137 82" stroke="#38bdf8" stroke-width="2.5" stroke-linecap="round"/>
      <text x="140" y="158" fill="#98989f" font-size="10" text-anchor="middle">Локти под 45° к корпусу, плавный жим вверх</text>
    </svg>`
  },
  plank: {
    videoUrl: "https://www.youtube.com/results?search_query=%D0%BF%D0%BB%D0%B0%D0%BD%D0%BA%D0%B0+%D0%BD%D0%B0+%D0%BF%D1%80%D0%B5%D0%B4%D0%BF%D0%BB%D0%B5%D1%87%D1%8C%D1%8F%D1%85+%D0%BF%D1%80%D0%B0%D0%B2%D0%B8%D0%BB%D1%8C%D0%BD%D0%B0%D1%8F+%D1%82%D0%B5%D1%85%D0%BD%D0%B8%D0%BA%D0%B0",
    svg: `<svg viewBox="0 0 280 170" fill="none" xmlns="http://www.w3.org/2000/svg">
      <line x1="25" y1="138" x2="255" y2="138" stroke="#3a3a40" stroke-width="2"/>
      <circle cx="68" cy="96" r="10" stroke="#fff" stroke-width="3"/>
      <path d="M80 100L208 124L214 136" stroke="#fff" stroke-width="3.5" stroke-linecap="round"/>
      <path d="M92 102V134H72" stroke="#fff" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>
      <line x1="84" y1="88" x2="206" y2="110" stroke="var(--accent)" stroke-width="2.5" stroke-dasharray="5 4"/>
      <text x="140" y="158" fill="#98989f" font-size="10" text-anchor="middle">Одна прямая линия, пресс и ягодицы напряжены</text>
    </svg>`
  },
  lunge: {
    videoUrl: "https://www.youtube.com/results?search_query=%D0%B2%D1%8B%D0%BF%D0%B0%D0%B4%D1%8B+%D0%BD%D0%B0%D0%B7%D0%B0%D0%B4+%D1%82%D0%B5%D1%85%D0%BD%D0%B8%D0%BA%D0%B0+%D0%B2%D1%8B%D0%BF%D0%BE%D0%BB%D0%BD%D0%B5%D0%BD%D0%B8%D1%8F",
    svg: `<svg viewBox="0 0 280 170" fill="none" xmlns="http://www.w3.org/2000/svg">
      <line x1="30" y1="148" x2="250" y2="148" stroke="#3a3a40" stroke-width="2"/>
      <circle cx="140" cy="36" r="11" stroke="#fff" stroke-width="3"/>
      <line x1="140" y1="47" x2="140" y2="92" stroke="#fff" stroke-width="3.5" stroke-linecap="round"/>
      <path d="M140 92L180 96L180 146" stroke="#fff" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M140 92L104 132H80" stroke="#fff" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>
      <line x1="140" y1="58" x2="140" y2="88" stroke="#fff" stroke-width="3" stroke-linecap="round"/>
      <rect x="132" y="86" width="16" height="9" rx="3" fill="var(--accent)"/>
      <text x="140" y="164" fill="#98989f" font-size="10" text-anchor="middle">Углы 90° в обоих коленях, корпус вертикально</text>
    </svg>`
  },
  ohp: {
    videoUrl: "https://www.youtube.com/results?search_query=%D0%B0%D1%80%D0%BC%D0%B5%D0%B9%D1%81%D0%BA%D0%B8%D0%B9+%D0%B6%D0%B8%D0%BC+%D1%81%D1%82%D0%BE%D1%8F+%D1%82%D0%B5%D1%85%D0%BD%D0%B8%D0%BA%D0%B0",
    svg: `<svg viewBox="0 0 280 170" fill="none" xmlns="http://www.w3.org/2000/svg">
      <line x1="50" y1="148" x2="230" y2="148" stroke="#3a3a40" stroke-width="2"/>
      <circle cx="140" cy="54" r="11" stroke="#fff" stroke-width="3"/>
      <path d="M140 65V108M140 108L126 146M140 108L154 146" stroke="#fff" stroke-width="3.5" stroke-linecap="round"/>
      <path d="M140 74L114 58V26M140 74L166 58V26" stroke="#fff" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>
      <rect x="102" y="18" width="76" height="8" rx="4" fill="var(--accent)"/>
      <path d="M188 54V26M183 32L188 26L193 32" stroke="#38bdf8" stroke-width="2.5" stroke-linecap="round"/>
      <text x="140" y="164" fill="#98989f" font-size="10" text-anchor="middle">Жим строго вверх, поясница без переразгиба</text>
    </svg>`
  },
  lateral_raise: {
    videoUrl: "https://www.youtube.com/results?search_query=%D0%BC%D0%B0%D1%85%D0%B8+%D0%B3%D0%B0%D0%BD%D1%82%D0%B5%D0%BB%D1%8F%D0%BC%D0%B8+%D0%B2+%D1%81%D1%82%D0%BE%D1%80%D0%BE%D0%BD%D1%8B+%D1%82%D0%B5%D1%85%D0%BD%D0%B8%D0%BA%D0%B0",
    svg: `<svg viewBox="0 0 280 170" fill="none" xmlns="http://www.w3.org/2000/svg">
      <line x1="50" y1="148" x2="230" y2="148" stroke="#3a3a40" stroke-width="2"/>
      <circle cx="140" cy="40" r="11" stroke="#fff" stroke-width="3"/>
      <path d="M140 51V100M140 100L126 146M140 100L154 146" stroke="#fff" stroke-width="3.5" stroke-linecap="round"/>
      <line x1="82" y1="64" x2="198" y2="64" stroke="#fff" stroke-width="3.5" stroke-linecap="round"/>
      <rect x="68" y="59" width="16" height="10" rx="3" fill="var(--accent)"/>
      <rect x="196" y="59" width="16" height="10" rx="3" fill="var(--accent)"/>
      <path d="M84 96A42 42 0 0 1 78 72" stroke="#38bdf8" stroke-width="2.5" stroke-linecap="round"/>
      <path d="M196 96A42 42 0 0 0 202 72" stroke="#38bdf8" stroke-width="2.5" stroke-linecap="round"/>
      <text x="140" y="164" fill="#98989f" font-size="10" text-anchor="middle">Подъём до уровня плеч, локти слегка согнуты</text>
    </svg>`
  },
  arms: {
    videoUrl: "https://www.youtube.com/results?search_query=%D1%81%D0%B3%D0%B8%D0%B1%D0%B0%D0%BD%D0%B8%D1%8F+%D0%BD%D0%B0+%D0%B1%D0%B8%D1%86%D0%B5%D0%BF%D1%81+%D0%B8+%D1%84%D1%80%D0%B0%D0%BD%D1%86%D1%83%D0%B7%D1%81%D0%BA%D0%B8%D0%B9+%D0%B6%D0%B8%D0%BC+%D1%81+%D0%B3%D0%B0%D0%BD%D1%82%D0%B5%D0%BB%D1%8F%D0%BC%D0%B8",
    svg: `<svg viewBox="0 0 280 170" fill="none" xmlns="http://www.w3.org/2000/svg">
      <line x1="50" y1="148" x2="230" y2="148" stroke="#3a3a40" stroke-width="2"/>
      <circle cx="140" cy="40" r="11" stroke="#fff" stroke-width="3"/>
      <path d="M140 51V102M140 102L126 146M140 102L154 146" stroke="#fff" stroke-width="3.5" stroke-linecap="round"/>
      <path d="M140 62L116 88L128 64M140 62L164 88L152 64" stroke="#fff" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>
      <circle cx="128" cy="60" r="6" fill="var(--accent)"/>
      <circle cx="152" cy="60" r="6" fill="var(--accent)"/>
      <text x="140" y="164" fill="#98989f" font-size="10" text-anchor="middle">Локти прижаты к корпусу, без раскачки спиной</text>
    </svg>`
  },
  bicycle: {
    videoUrl: "https://www.youtube.com/results?search_query=%D1%83%D0%BF%D1%80%D0%B0%D0%B6%D0%BD%D0%B5%D0%BD%D0%B8%D0%B5+%D0%B2%D0%B5%D0%BB%D0%BE%D1%81%D0%B8%D0%BF%D0%B5%D0%B4+%D0%BD%D0%B0+%D0%BF%D1%80%D0%B5%D1%81%D1%81+%D1%82%D0%B5%D1%85%D0%BD%D0%B8%D0%BA%D0%B0",
    svg: `<svg viewBox="0 0 280 170" fill="none" xmlns="http://www.w3.org/2000/svg">
      <line x1="25" y1="140" x2="255" y2="140" stroke="#3a3a40" stroke-width="2"/>
      <circle cx="76" cy="100" r="10" stroke="#fff" stroke-width="3"/>
      <path d="M86 108L134 130L154 96L132 90" stroke="#fff" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>
      <line x1="134" y1="130" x2="206" y2="112" stroke="var(--accent)" stroke-width="3.5" stroke-linecap="round"/>
      <line x1="88" y1="100" x2="122" y2="90" stroke="#38bdf8" stroke-width="3" stroke-linecap="round"/>
      <text x="140" y="158" fill="#98989f" font-size="10" text-anchor="middle">Поясница прижата к полу, поворот плечом к колену</text>
    </svg>`
  },
  side_leg: {
    videoUrl: "https://www.youtube.com/results?search_query=%D0%BF%D0%BE%D0%B4%D1%8A%D0%B5%D0%BC+%D0%BD%D0%BE%D0%B3%D0%B8+%D0%BB%D0%B5%D0%B6%D0%B0+%D0%BD%D0%B0+%D0%B1%D0%BE%D0%BA%D1%83+%D1%81+%D1%83%D1%82%D1%8F%D0%B6%D0%B5%D0%BB%D0%B8%D1%82%D0%B5%D0%BB%D1%8F%D0%BC%D0%B8+%D1%82%D0%B5%D1%85%D0%BD%D0%B8%D0%BA%D0%B0",
    svg: `<svg viewBox="0 0 280 170" fill="none" xmlns="http://www.w3.org/2000/svg">
      <line x1="25" y1="140" x2="255" y2="140" stroke="#3a3a40" stroke-width="2"/>
      <circle cx="68" cy="118" r="10" stroke="#fff" stroke-width="3"/>
      <path d="M76 126L138 132L216 134" stroke="#fff" stroke-width="3.5" stroke-linecap="round"/>
      <line x1="138" y1="132" x2="206" y2="78" stroke="var(--accent)" stroke-width="3.5" stroke-linecap="round"/>
      <rect x="194" y="74" width="14" height="9" rx="2" fill="var(--accent)"/>
      <path d="M214 120A56 56 0 0 0 206 90" stroke="#38bdf8" stroke-width="2.5" stroke-linecap="round"/>
      <text x="140" y="158" fill="#98989f" font-size="10" text-anchor="middle">Корпус в одну линию, носок на себя, без рывка</text>
    </svg>`
  },
  dead_bug: {
    videoUrl: "https://www.youtube.com/results?search_query=%D1%83%D0%BF%D1%80%D0%B0%D0%B6%D0%BD%D0%B5%D0%BD%D0%B8%D0%B5+%D0%BC%D0%B5%D1%80%D1%82%D0%B2%D1%8B%D0%B9+%D0%B6%D1%83%D0%BA+%D1%82%D0%B5%D1%85%D0%BD%D0%B8%D0%BA%D0%B0+%D0%B2%D1%8B%D0%BF%D0%BE%D0%BB%D0%BD%D0%B5%D0%BD%D0%B8%D1%8F",
    svg: `<svg viewBox="0 0 280 170" fill="none" xmlns="http://www.w3.org/2000/svg">
      <line x1="25" y1="140" x2="255" y2="140" stroke="#3a3a40" stroke-width="2"/>
      <circle cx="68" cy="126" r="10" stroke="#fff" stroke-width="3"/>
      <line x1="80" y1="134" x2="154" y2="134" stroke="#fff" stroke-width="3.5" stroke-linecap="round"/>
      <path d="M104 134V84M154 134V96H188" stroke="#fff" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>
      <line x1="104" y1="134" x2="60" y2="122" stroke="var(--accent)" stroke-width="3.5" stroke-linecap="round"/>
      <line x1="154" y1="134" x2="214" y2="120" stroke="var(--accent)" stroke-width="3.5" stroke-linecap="round"/>
      <text x="140" y="158" fill="#98989f" font-size="10" text-anchor="middle">Поясница прижата к полу, вытягиваем разноимённые руку и ногу</text>
    </svg>`
  },
  clamshell: {
    videoUrl: "https://www.youtube.com/results?search_query=%D1%83%D0%BF%D1%80%D0%B0%D0%B6%D0%BD%D0%B5%D0%BD%D0%B8%D0%B5+%D1%80%D0%B0%D0%BA%D1%83%D1%88%D0%BA%D0%B0+%D1%81+%D1%80%D0%B5%D0%B7%D0%B8%D0%BD%D0%BA%D0%BE%D0%B9+%D1%82%D0%B5%D1%85%D0%BD%D0%B8%D0%BA%D0%B0",
    svg: `<svg viewBox="0 0 280 170" fill="none" xmlns="http://www.w3.org/2000/svg">
      <line x1="25" y1="140" x2="255" y2="140" stroke="#3a3a40" stroke-width="2"/>
      <circle cx="68" cy="116" r="10" stroke="#fff" stroke-width="3"/>
      <path d="M78 124L134 130L180 132L158 136" stroke="#fff" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M134 130L176 92L158 134" stroke="var(--accent)" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>
      <line x1="166" y1="100" x2="170" y2="128" stroke="#38bdf8" stroke-width="2.5" stroke-dasharray="3 3"/>
      <text x="140" y="158" fill="#98989f" font-size="10" text-anchor="middle">Стопы сомкнуты, раскрываем колено без завала таза</text>
    </svg>`
  },
  band_row: {
    videoUrl: "https://www.youtube.com/results?search_query=%D1%82%D1%8F%D0%B3%D0%B0+%D1%80%D0%B5%D0%B7%D0%B8%D0%BD%D0%BA%D0%B8+%D0%BA+%D0%BF%D0%BE%D1%8F%D1%81%D1%83+%D1%81%D0%B8%D0%B4%D1%8F+%D1%82%D0%B5%D1%85%D0%BD%D0%B8%D0%BA%D0%B0",
    svg: `<svg viewBox="0 0 280 170" fill="none" xmlns="http://www.w3.org/2000/svg">
      <line x1="25" y1="140" x2="255" y2="140" stroke="#3a3a40" stroke-width="2"/>
      <circle cx="94" cy="68" r="10" stroke="#fff" stroke-width="3"/>
      <path d="M94 78V134H202" stroke="#fff" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M94 92L74 108L110 110" stroke="#fff" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>
      <line x1="110" y1="110" x2="202" y2="128" stroke="var(--accent)" stroke-width="3.5"/>
      <text x="140" y="158" fill="#98989f" font-size="10" text-anchor="middle">Спина прямая, сводим лопатки и опускаем плечи</text>
    </svg>`
  },
  stretch: {
    videoUrl: "https://www.youtube.com/results?search_query=%D0%B7%D0%B0%D0%BC%D0%B8%D0%BD%D0%BA%D0%B0+%D0%B8+%D1%80%D0%B0%D1%81%D1%82%D1%8F%D0%B6%D0%BA%D0%B0+%D0%BF%D0%BE%D1%81%D0%BB%D0%B5+%D1%82%D1%80%D0%B5%D0%BD%D0%B8%D1%80%D0%BE%D0%B2%D0%BA%D0%B8+5+%D0%BC%D0%B8%D0%BD%D1%83%D1%82",
    svg: `<svg viewBox="0 0 280 170" fill="none" xmlns="http://www.w3.org/2000/svg">
      <line x1="25" y1="140" x2="255" y2="140" stroke="#3a3a40" stroke-width="2"/>
      <circle cx="176" cy="120" r="10" stroke="#fff" stroke-width="3"/>
      <path d="M68 136H132L158 116" stroke="#fff" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>
      <line x1="166" y1="126" x2="222" y2="134" stroke="var(--accent)" stroke-width="3.5" stroke-linecap="round"/>
      <text x="140" y="158" fill="#98989f" font-size="10" text-anchor="middle">Спокойное глубокое дыхание, плавное вытяжение</text>
    </svg>`
  }
};
