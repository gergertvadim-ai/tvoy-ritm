---
name: kinetic-ui-guard
description: >-
  Use this skill when editing HTML, CSS, themes, screens, modals, or the mobile workout
  player in «ТВОЙ РИТМ» (`www/index.html`, `www/css/styles.css`, UI rendering in `www/js/app.js`).
  Enforces the Kinetic Rhythm design system, `male`/`female` CSS variables, 360×640 no-scroll
  player layout, and strict UX constraints.
---

# Kinetic UI Guard

Обеспечивает сохранение дизайн-системы *Kinetic Rhythm* и строгих UX-ограничений «ТВОЙ РИТМ» при любых правках интерфейса.

## Обязательные правила экранов
1. **Экран приветствия (`#welcome-screen`):** чистый экран входа (`#btn-welcome-vkid` + компактные ссылки на Оферту `legal/terms.html` и Политику `legal/privacy.html`), без лишних служебных плашек.
2. **Главная («Тренировка», `#tab-workout`):**
   - Не добавлять плашку статуса синхронизации в `.topbar` (ломает мобильную вёрстку).
   - Список упражнений по умолчанию скрыт под кнопкой «Смотреть упражнения» / «Скрыть упражнения».
   - Управление этапом, целью и уровнем — только в «Настройках» (не возвращать на главную).
3. **Плеер (`100dvh` на `360×640 px` без скролла):**
   - Кнопка «Пропустить» — строго в верхнем левом углу.
   - Кнопка `⇄ Заменить` — справа от названия упражнения.
   - Круговой SVG-таймер, плашка инвентаря, персональные фразы на отдыхе (`#player-coach-box`).
   - Перед первым подходом — блок подготовки с 3-фазной автопереключающейся SVG-схемой и поисковой ссылкой на YouTube (`https://www.youtube.com/results?search_query=...`, никогда не использовать `watch?v=`).
4. **Служебные элементы:** не возвращать в интерфейс тестовые кнопки и отладочные токены (ранее использовавшиеся `#btn-add-test-workout` и `#settings-token-info` уже удалены из `www/index.html`).

## Темы и стили (`www/css/styles.css`)
- Переключение через `data-theme`:
  - `male` (`:root`): фон `#0B0D10`, акценты `#C8FF00` и `#FF5A36`.
  - `female` (`[data-theme="female"]`): фон `#0E0B10`, акценты `#FF6B9D` и `#FFB86C`.
- **Не хардкодить цвета** в новых стилях и inline-SVG — использовать CSS-переменные (`var(--bg-base)`, `var(--bg-card)`, `var(--accent-lime)`, `var(--accent-coral)`, `var(--text-primary)` и др.) или `currentColor`.
- При изменении `styles.css` проверять, чтобы новые элементы корректно читались в обеих темах.

## Проверка перед завершением
1. Проверь изменённые файлы на отсутствие прямых ссылок `youtube.com/watch?v=` и захардкоженных hex-цветов вне объявлений тем.
2. Проверь, что не удалены и не переименованы рабочие DOM-ID (`#welcome-screen`, `#tab-workout`, `#player-coach-box`, `#modal-exercise`, `#modal-achievement-card`, `#modal-delete-account`).
3. Для любых изменений плеера мысленно или в браузере проверь компоновку под экран `360×640 px` (отсутствие вертикального скролла и обрезки кнопок).
