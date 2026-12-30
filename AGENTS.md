# AGENTS.md — Правила разработки «ТВОЙ РИТМ»

> Единая карта всех инструкций, скиллов и агентов проекта лежит в [`.agents/README.md`](.agents/README.md).
> Подробный контекст и статус этапов — в [`ANTIGRAVITY_HANDOFF.md`](ANTIGRAVITY_HANDOFF.md).

## Стиль работы и обязательное правило
- Владелец проекта — не разработчик: общайся **на русском, просто и без лишнего жаргона**.
- **Обязательное правило:** прежде чем писать или менять любой код, кратко согласуй план доработок с владельцем и дождись явного подтверждения («ок», «да», «делай»).
- После правок сам запускай проверки (синтаксис, тесты, ссылки, `git diff`).

## Принципы проекта
- **Offline-first:** все основные функции тренировок обязаны работать без интернета через `localStorage` (`STORAGE_KEY = 'tvoy_ritm_state_v4'`). Сетевые запросы не должны блокировать интерфейс.
- **Бэкенд в РФ (152-ФЗ):** собственные сервер и БД PostgreSQL в `backend/` (Amvera, `amvera.yml`). Старых `profiles/*.js` и Supabase (`cloud.js`) в проекте больше нет.
- **Изоляция данных и серверная проверка:** каждый защищённый запрос (`/api/v1/...`) определяет пользователя только по проверенному JWT (`req.user.id`), статус подписки проверяется на сервере.
- **Никаких секретов в клиенте и Git:** приватные ключи, пароли БД, JWT-секреты, keystore и платёжные ключи — только в `.env` / GitHub Secrets.

## Карта ключевых файлов
- `www/index.html` — все экраны и модальные окна. Фактически подключённые скрипты: `js/api.js`, `js/exercises-svg.js`, `js/app.js`. (Файлы `achievements.js`, `illustrations.js`, `phrases.js`, `programs.js` в `www/js/` сейчас **не подключены** — не редактируй их вместо рабочих.)
- `www/css/styles.css` — дизайн-система *Kinetic Rhythm* с темами через `data-theme`:
  - `male`: фон `#0B0D10`, акценты `#C8FF00`, `#FF5A36`.
  - `female`: фон `#0E0B10`, акценты `#FF6B9D`, `#FFB86C`.
- `www/js/api.js` — клиент российского бэкенда (`api/v1`), сессии, очередь синка, `STORAGE_KEY = 'tvoy_ritm_state_v4'`.
- `www/js/app.js` — состояние, темы, онбординг, плеер, таймеры, 5 звуков (Web Audio API), Wake Lock, 12 достижений + `<canvas>`-карточки + нативный/веб-шеринг, графики замеров, календарь, экспорт JSON, удаление аккаунта.
- `www/js/exercises-svg.js` — каталог упражнений, разминка, 3-фазные SVG-схемы, целевые мышцы, ссылки на поиск в YouTube (`https://www.youtube.com/results?search_query=...`), матрица 72 программ (2 пола × 4 цели × 3 этапа × 3 дня) и подмена под инвентарь.
- `www/legal/` — `privacy.html`, `terms.html`, `medical.html`.
- `www/admin/index.html` — веб-панель владельца (исключается из Android APK/AAB в CI).
- `www/sw.js` — PWA Service Worker (`CACHE_NAME = 'tvoy-ritm-v4'`).
- `backend/` — API на Node.js 20 + Fastify + TypeScript + PostgreSQL (`/health`, `/api/v1/...`).
- `android/` и `capacitor.config.json` — Capacitor 6 (`ru.tvoyritm.app`, `allowMixedContent: false`, `minifyEnabled true`, `shrinkResources true`).
- `.github/workflows/build-apk.yml`, `.github/workflows/deploy-pages.yml` — CI/CD для Android (APK/AAB + иконка 512×512) и GitHub Pages PWA.

## Строгие ограничения UX и стиля
- **Приветствие (`#welcome-screen`):** чистый экран входа (VK ID `#btn-welcome-vkid` + компактные ссылки на Оферту и Политику), без лишних служебных плашек.
- **Главная («Тренировка», `#tab-workout`):** не добавлять плашку статуса синхронизации в шапку (ломает мобильную вёрстку). Список упражнений по умолчанию скрыт под кнопкой «Смотреть упражнения» / «Скрыть упражнения». Выбор этапа, цели и уровня — только в «Настройках».
- **Плеер:** `100dvh` без скролла на `360×640 px`. Кнопка «Пропустить» слева вверху, `⇄ Заменить` справа от названия. Перед первым подходом — блок подготовки с 3-фазной автопереключающейся SVG-схемой и ссылкой на поиск YouTube (не использовать прямые `watch?v=`).
- **Стили:** не хардкодить цвета в обход CSS-переменных тем `male` / `female`.

## Профильные скиллы
Перед задачей из соответствующей области открой нужный `SKILL.md` в `.agents/plugins/tvoy-ritm-agent/skills/`:
`kinetic-ui-guard`, `workouts-and-achievements`, `rf-backend-auth`, `rustore-monetization-security`, `android-capacitor-release`, `rustore-compliance-qa`, `seo-aso-rustore`.
