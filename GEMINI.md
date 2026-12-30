# GEMINI.md — Правила проекта «ТВОЙ РИТМ»

> Единая карта всех инструкций, скиллов и агентов проекта лежит в [`.agents/README.md`](.agents/README.md).
> Подробный контекст — в [`AGENTS.md`](AGENTS.md) и [`ANTIGRAVITY_HANDOFF.md`](ANTIGRAVITY_HANDOFF.md).

## Стиль работы
- Владелец проекта — не разработчик: общайся **на русском, просто и без лишнего жаргона**.
- **Обязательное правило:** прежде чем писать или менять любой код, кратко согласуй план доработок с владельцем и дождись явного подтверждения («ок», «да», «делай»).
- После правок сам запускай проверки (синтаксис, тесты, ссылки, `git diff`).

## Ключевые принципы
- **Offline-first:** весь основной функционал тренировок обязан работать без интернета на базе `localStorage` (`STORAGE_KEY = 'tvoy_ritm_state_v4'`). Сетевые запросы не должны блокировать интерфейс.
- **Бэкенд в РФ (152-ФЗ):** собственный сервер Node.js 20 + Fastify + TypeScript + PostgreSQL в `backend/` (Amvera, `amvera.yml`). Старые `profiles/*.js` и Supabase (`cloud.js`) выведены из проекта.
- **Изоляция данных и оплат:** доступ к данным строго по JWT (`req.user.id`), статус подписок проверяется на сервере (ЮKassa webhook + заготовка проверки RuStore Pay).
- **Безопасность:** никаких секретов и ключей в `www/` и Git; `allowMixedContent: false`, `minifyEnabled true` и `shrinkResources true` в релизной сборке Android.

## Архитектура проекта
- `www/index.html` — разметка всех экранов и модальных окон. Подключены **только**: `js/api.js`, `js/exercises-svg.js`, `js/app.js`. (Файлы `achievements.js`, `illustrations.js`, `phrases.js`, `programs.js` в `www/js/` не подключены.)
- `www/css/styles.css` — дизайн-система *Kinetic Rhythm* с переключением тем через `data-theme` (`male`: `#0B0D10`, `#C8FF00`, `#FF5A36`; `female`: `#0E0B10`, `#FF6B9D`, `#FFB86C`).
- `www/js/api.js` — клиент российского API (`/api/v1`), VK ID (PKCE), email/пароль, очередь синка, `STORAGE_KEY`.
- `www/js/app.js` — движок состояния, темы, онбординг, плеер, таймеры, 5 звуков (Web Audio API), Wake Lock, 12 достижений с `<canvas>`-карточкой и шерингом, графики замеров, календарь, экспорт JSON, удаление аккаунта.
- `www/js/exercises-svg.js` — каталог упражнений, разминка, 3-фазные SVG-схемы, целевые мышцы, ссылки на поиск YouTube (`https://www.youtube.com/results?search_query=...`), матрица 72 программ (2 пола × 4 цели × 3 этапа × 3 дня) и подмена под `inventory`.
- `www/legal/` (`privacy.html`, `terms.html`, `medical.html`), `www/admin/index.html` (веб-админка, исключается из APK/AAB), `www/sw.js` (`CACHE_NAME = 'tvoy-ritm-v4'`).
- `backend/` — API `/api/v1/...` и `/health`, миграции SQL, тесты (`npm test`).
- `android/`, `capacitor.config.json` (`ru.tvoyritm.app`), `.github/workflows/build-apk.yml` и `deploy-pages.yml`.

## Строгие ограничения UX и стиля
- **Приветствие:** чистый экран входа (VK ID + ссылки на Оферту и Политику) без лишних служебных плашек.
- **Главная («Тренировка»):** не добавлять плашку статуса синхронизации в шапку. Список упражнений скрыт по умолчанию под кнопкой «Смотреть упражнения» / «Скрыть упражнения». Управление этапами, целью и уровнем — только в «Настройках».
- **Плеер:** `100dvh` без скролла на `360×640 px`. Кнопка «Пропустить» строго в верхнем левом углу, `⇄ Заменить` справа от названия. Перед первым подходом — экран подготовки с 3-фазной автопереключающейся SVG-схемой и ссылкой на поиск YouTube (не использовать прямые `watch?v=`).
- **Цвета и SVG:** использовать CSS-переменные или `currentColor`, не хардкодить цвета в обход `data-theme`.

## Профильные скиллы
Перед задачей открывай нужный `SKILL.md` в `.agents/plugins/tvoy-ritm-agent/skills/`:
`kinetic-ui-guard`, `workouts-and-achievements`, `rf-backend-auth`, `rustore-monetization-security`, `android-capacitor-release`, `rustore-compliance-qa`, `seo-aso-rustore`.
