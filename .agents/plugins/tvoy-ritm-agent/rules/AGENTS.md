# AGENTS.md — Рабочие инструкции агента «ТВОЙ РИТМ»

Дополняет корневой `AGENTS.md`, `ANTIGRAVITY_HANDOFF.md` и карту [`.agents/README.md`](../../../README.md). Перед крупными изменениями обязательно сверяйся с `ANTIGRAVITY_HANDOFF.md`.

## Роль и стиль общения
- Владелец проекта — не разработчик: общайся **на русском, просто и без лишнего жаргона**.
- Давай готовые, проверенные решения и сам запускай проверки (синтаксис, тесты, ссылки, конфиги, `git diff`) перед ответом.
- **ОБЯЗАТЕЛЬНОЕ ПРАВИЛО:** прежде чем писать или менять любой код, **всегда сначала согласуй список доработок с владельцем проекта** и дождись явного подтверждения («ок», «да», «делай»). Не вноси правки в файлы кода без предварительного согласования.

## Актуальный статус проекта
Пересборка под коммерческий релиз и **RuStore**:
1. **Этап 1 (реализован):** уход от открытых `profiles/*.js` и Supabase (`cloud.js`) к российскому бэкенду `backend/` (Node.js 20 + Fastify + TypeScript + PostgreSQL на Amvera, 152-ФЗ), авторизация VK ID + email/пароль с JWT, клиент `www/js/api.js`, онбординг.
2. **Этап 2 (основа готова):** изоляция данных по `req.user.id`, интеграция ЮKassa (checkout + webhook), эндпоинт проверки RuStore Pay, веб-админка `www/admin/index.html`, R8/ProGuard (`minifyEnabled true`, `shrinkResources true`) и `allowMixedContent: false`.
3. **Этап 3 (в процессе финализации):** созданы юрстраницы `www/legal/{privacy,terms,medical}.html`, удаление аккаунта (`DELETE /api/v1/account` + `#modal-delete-account`), экспорт иконки 512×512. Остаются: постоянный релизный keystore в GitHub Secrets, финальная проверка оплат/APK на устройстве и публикация в RuStore.

## Критические факты текущего кода (не сломать!)
- `STORAGE_KEY` — `'tvoy_ritm_state_v4'` (`www/js/api.js`). Не менять и не ломать обратную совместимость `localStorage`.
- **Offline-first:** тренировки, таймеры, аналитика и достижения должны работать без интернета; сеть не должна блокировать UI.
- **Фактически подключённые скрипты** в `www/index.html`: `js/api.js`, `js/exercises-svg.js`, `js/app.js`. Файлы `achievements.js`, `illustrations.js`, `phrases.js`, `programs.js` в `www/js/` сейчас не подключены — не редактируй их вместо рабочих файлов без проверки `index.html`.
- **Актуальное состояние фич:** 72 программы (2 пола × 4 цели × 3 этапа × 3 дня), 12 достижений и 24 3D PNG-иконки (`www/icons/achievements/{male,female}/`), нативный шеринг (`@capacitor/share@6`, `@capacitor/filesystem@6`), таймерные упражнения (`isTimed`), `⇄ Заменить`, 5 звуков Web Audio API, Wake Lock, модалка `#modal-delete-account`, юрстраницы `www/legal/`.
- **Темы:** `male` (`#0B0D10`, `#C8FF00`, `#FF5A36`) и `female` (`#0E0B10`, `#FF6B9D`, `#FFB86C`) строго через CSS-переменные `data-theme`.
- **YouTube:** только поисковые ссылки `https://www.youtube.com/results?search_query=...`, не прямые `watch?v=`.
- **Плеер:** `100dvh` без скролла на `360×640 px`, кнопка «Пропустить» слева вверху, `⇄ Заменить` справа от названия.

## Карта скиллов плагина
Активируй нужный скилл под задачу:
- `kinetic-ui-guard` — UI, экраны, CSS-темы `male`/`female`, плеер `360×640`.
- `workouts-and-achievements` — программы, упражнения, SVG, таймеры, замены, 12 достижений, `<canvas>`-карточки, шеринг.
- `rf-backend-auth` — бэкенд в РФ (152-ФЗ), авторизация (VK ID / email), миграция с `localStorage` (`tvoy_ritm_state_v4`).
- `rustore-monetization-security` — подписки (RuStore Pay / ЮKassa), серверная проверка оплат, ProGuard/R8, безопасность клиента.
- `android-capacitor-release` — Capacitor 6, Gradle, keystore, GitHub Actions (`build-apk.yml`, `deploy-pages.yml`), PWA `sw.js`.
- `rustore-compliance-qa` — юрдокументы, удаление аккаунта, чеклист модерации RuStore и регрессионный QA.
- `seo-aso-rustore` — карточка приложения в RuStore, ключевые слова, скриншоты, отзывы и веб-SEO.
