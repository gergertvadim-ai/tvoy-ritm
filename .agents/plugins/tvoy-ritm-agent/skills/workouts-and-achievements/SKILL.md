---
name: workouts-and-achievements
description: >-
  Use this skill when modifying exercises, workout programs (72 programs matrix), warmups,
  3-phase SVG diagrams, timed exercises, exercise swaps, motivational phrases, Web Audio
  sounds, Wake Lock, calorie equivalents, the 12 achievements, 3D PNG icons, canvas cards,
  or native/web sharing in «ТВОЙ РИТМ».
---

# Workouts & Achievements

Инструкции по работе с доменной логикой тренировок, SVG-иллюстрациями, достижениями и нативным шерингом.

## Перед правками проверь подключённые файлы
В `www/index.html` сейчас подключены **только**:
- `www/js/api.js` (клиент российского API `/api/v1`, сессии, очередь синка, `STORAGE_KEY = 'tvoy_ritm_state_v4'`)
- `www/js/exercises-svg.js` (каталог упражнений, 72 программы, SVG-схемы, замены, таймеры)
- `www/js/app.js` (состояние, плеер, таймеры, 12 достижений, `<canvas>`-карточки, шеринг, аналитика, настройки)

В `www/js/` также лежат `achievements.js`, `illustrations.js`, `phrases.js`, `programs.js` — **перед правкой всегда проверяй `www/index.html`**, чтобы не изменить неподключённый файл.

## Упражнения и 72 программы
- Матрица программ: **2 пола × 4 цели (`comeback`, `weight_loss`, `toning`, `strength`) × 3 этапа × 3 дня = 72 программы**.
- **Таймерные упражнения (`isTimed: true`):** задают длительность по уровню через `workSecByLevel` (скакалка, джампинг-джеки, планка, лодочка, изометрия шеи и таймерные альтернативы). Не ломай переключение «повторения ↔ таймер» в плеере.
- **Замена упражнений (`openSwapExerciseModal`, `getAlternativesForExercise`):** альтернативы подбираются с учётом целевых мышц и доступного инвентаря (`inventory`).
- **SVG-схемы:** 3-фазные, с автопереключением и кнопкой «▶ Авто» в `#modal-exercise`; используйте `currentColor`/переменные темы.
- **Видео-ссылки:** только поиск YouTube `https://www.youtube.com/results?search_query=...`, не прямые `watch?v=`.

## Достижения, шеринг и контент
- **12 достижений** и **24 3D PNG-иконки** в `www/icons/achievements/male/` и `www/icons/achievements/female/`. При добавлении или переименовании достижения обязательно проверяй наличие обеих тем иконок.
- **Поле `hour`** в записях выполненных тренировок нужно для достижения «Ранняя пташка» — не теряй его при изменении формата записи или миграции.
- **Карточки и шеринг:** `<canvas id="ach-share-canvas" width="720" height="900">` и `shareAchievementImage()` в `www/js/app.js` (работает через `@capacitor/share@6` и `@capacitor/filesystem@6` в APK и через Web Share / скачивание в браузере). Не удаляй fallback для веб-версии!
- **Фразы и звук:** 30 стартовых фраз, 50 мужских + 50 женских финальных фраз, 5 звуков Web Audio API, Wake Lock, универсальный `guiltyPleasure`.

## Проверка перед завершением
1. Проверь синтаксис изменённых JS-файлов командой:
   `node --check "www/js/app.js"; node --check "www/js/exercises-svg.js"`
2. Проверь, что все пути к иконкам достижений в коде реально существуют в `www/icons/achievements/{male,female}/`.
3. Убедись, что `STORAGE_KEY` (`tvoy_ritm_state_v4`) и поля истории тренировок (включая `hour`) сохраняют обратную совместимость.
