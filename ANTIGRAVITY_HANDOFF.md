# ANTIGRAVITY_HANDOFF.md — «ТВОЙ РИТМ»

> Инструкция для любой AI-модели / агента: прочитай этот файл и [`.agents/README.md`](.agents/README.md) перед внесением любых правок. Это коммерческое мобильное фитнес-приложение (PWA + Android APK/AAB через Capacitor 6 + собственный бэкенд в РФ по 152-ФЗ). Владелец проекта — не разработчик, поэтому общайся по-русски, просто, согласовывай план до изменения кода и проверяй себя сам.

## 1. Цель и ключевые принципы
- **Текущая версия:** коммерческая версия «ТВОЙ РИТМ» (`ru.tvoyritm.app`), готовимая к релизу в **RuStore**.
- **Единая кодовая база (PWA + Android):**
  - **Web / PWA:** папка `www/`, автодеплой на GitHub Pages через `.github/workflows/deploy-pages.yml` (`CACHE_NAME = 'tvoy-ritm-v4'` в `www/sw.js`).
  - **Android APK/AAB:** папка `android/`, сборка через `.github/workflows/build-apk.yml` (Capacitor 6 + Gradle + R8/ProGuard + подпись релизным keystore из GitHub Secrets + выгрузка иконки 512×512).
  - **Бэкенд в РФ (152-ФЗ):** `backend/` (Node.js 20 + Fastify + TypeScript + PostgreSQL), деплой на Amvera (Moscow-1, `amvera.yml`).
- **Offline-first:** весь основной функционал тренировок работает без интернета на базе `localStorage` (`STORAGE_KEY = 'tvoy_ritm_state_v4'`). Сетевые запросы не должны блокировать интерфейс.

## 2. Что уже реализовано (НЕ ЛОМАТЬ!)
- **Дизайн-система *Kinetic Rhythm*** (`www/css/styles.css`): две темы через `data-theme`:
  - `male`: фон `#0B0D10`, акценты `#C8FF00` и `#FF5A36`.
  - `female`: фон `#0E0B10`, акценты `#FF6B9D` и `#FFB86C`.
- **Плеер без скролла (`100dvh` на 360×640 px):** кнопка «Пропустить» слева вверху, `⇄ Заменить` справа от названия, круговой SVG-таймер, плашка инвентаря, персональные фразы на отдыхе (`#player-coach-box`).
- **Таймерные упражнения (`isTimed: true`) и замена на лету** (`openSwapExerciseModal`, `getAlternativesForExercise`) с учётом целевых мышц и инвентаря.
- **72 программы** (2 пола × 4 цели × 3 этапа × 3 дня) в `www/js/exercises-svg.js`, 3-фазные SVG-схемы с кнопкой «▶ Авто» в `#modal-exercise`, поисковые ссылки на YouTube (не прямые `watch?v=`).
- **12 достижений + 24 3D PNG-иконки** в `www/icons/achievements/male/` и `www/icons/achievements/female/`, `<canvas id="ach-share-canvas" width="720" height="900">`, нативный шеринг (`@capacitor/share@6`, `@capacitor/filesystem@6`) и веб-fallback.
- **Контент и аналитика:** стартовые и финальные фразы, 5 звуков Web Audio API, Wake Lock, универсальный `guiltyPleasure`, графики замеров, календарь активности, поле `hour` для достижения «Ранняя пташка».
- **Бэкенд и авторизация (Этап 1 выполнен):**
  - Старые `profiles/*.js`, `www/js/cloud.js` (Supabase) и тестовые/служебные элементы `#btn-add-test-workout`, `#settings-token-info` **уже удалены**.
  - Клиент `www/js/api.js` работает с собственным API `/api/v1` на Amvera.
  - Авторизация: **VK ID** (OAuth 2.1 + PKCE) + резервный вход **email + пароль**, JWT и строгая изоляция по `req.user.id`.
  - Миграция локальных тренировок (`POST /api/v1/workouts/migrate`), экспорт (`GET /api/v1/account/export`), каскадное удаление аккаунта (`DELETE /api/v1/account` + модалка `#modal-delete-account` в приложении).
- **Монетизация, безопасность и админка (основа Этапа 2 готова):**
  - **ЮKassa:** создание платежа (`POST /api/v1/billing/yookassa/create`) и обработка webhook (`POST /api/v1/billing/yookassa/webhook`).
  - **RuStore Pay:** эндпоинт серверной проверки (`POST /api/v1/billing/rustore/verify`).
  - **Админ-панель владельца:** `www/admin/index.html` (мониторинг, графики, выдача подписок, платежи, алерты по SMTP; автоматически исключается из Android APK/AAB в `build-apk.yml`).
  - **Безопасность Android:** `allowMixedContent: false` в `capacitor.config.json`, `minifyEnabled true` и `shrinkResources true` в `android/app/build.gradle`.
- **Юридические страницы (часть Этапа 3 готова):** `www/legal/privacy.html`, `www/legal/terms.html`, `www/legal/medical.html`, ссылки на экране приветствия (`#welcome-screen`).

## 3. Структура проекта
- `www/index.html` — разметка экранов и модалок (подключены `js/api.js`, `js/exercises-svg.js`, `js/app.js`).
- `www/css/styles.css` — стили, темы `male` / `female`, 3D-иконки и прогресс-бары достижений.
- `www/js/api.js` — клиент российского API (`/api/v1`), сессии, очередь синка, `STORAGE_KEY`.
- `www/js/app.js` — состояние (`localStorage`), плеер, таймеры, 12 достижений, `<canvas>`-карточки, шеринг, аналитика, настройки, удаление аккаунта.
- `www/js/exercises-svg.js` — каталог упражнений, 72 программы, SVG-схемы, замены, таймеры.
- `www/js/{achievements,illustrations,phrases,programs}.js` — старые **неподключённые** файлы (проверять `www/index.html`).
- `www/legal/` — Политика конфиденциальности, Оферта и тарифы, отказ от медицинской ответственности.
- `www/admin/index.html` — веб-панель владельца.
- `www/sw.js` — Service Worker (`tvoy-ritm-v4`).
- `backend/` — Node.js 20 + Fastify + TypeScript + PostgreSQL (`src/modules/`: `auth`, `account`, `workouts`, `billing`, `admin`).
- `android/` — нативный Android-проект Capacitor 6 (`ru.tvoyritm.app`).
- `.github/workflows/build-apk.yml` и `deploy-pages.yml` — CI/CD.
- `.agents/` — локальный плагин, правила, 7 скиллов и единый справочник `.agents/README.md`.

## 4. Что остаётся до финального релиза в RuStore
- Настроить постоянный релизный **keystore** в GitHub Secrets (`ANDROID_KEYSTORE_BASE64`, `ANDROID_KEYSTORE_PASSWORD`, `KEY_ALIAS`, `KEY_PASSWORD`) и сохранить резервную копию вне GitHub.
- Проверить боевую оплату (ЮKassa / RuStore Pay SDK), релизную обфусцированную сборку (APK/AAB) и нативный шеринг на реальном Android-устройстве.
- Подготовить тестовый аккаунт, скриншоты и карточку приложения для модерации RuStore (см. скиллы `rustore-compliance-qa` и `seo-aso-rustore`).
- При каждом обновлении в RuStore увеличивать `versionCode` (+1) и `versionName` в `android/app/build.gradle`, не меняя `applicationId` (`ru.tvoyritm.app`).

## 5. Как работать с владельцем
- Общайся на русском, просто и без лишнего жаргона.
- Перед любыми изменениями кода согласуй план и дождись явного подтверждения («ок», «да», «делай»).
- Не меняй `STORAGE_KEY` (`tvoy_ritm_state_v4`) без обратной совместимости и миграции.
- Сохраняй все цвета через CSS-переменные (`data-theme`).
