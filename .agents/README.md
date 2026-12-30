# Инструкции, скиллы и агенты проекта «ТВОЙ РИТМ»

Этот файл — единая карта всех AI-инструкций, скиллов и агентов проекта. Всё специфичное для «ТВОЙ РИТМ» хранится **локально в папке проекта** (`c:\Тренировки\tvoy-ritm`), чтобы можно было подключить любую другую нейросеть/среду (Claude Code, Codex, Cursor, Windsurf, Gemini CLI, ChatGPT и др.) и сразу продолжить работу без потери контекста.

---

## 1. Где что лежит (полная карта файлов)

### Корневые инструкции и документация проекта
| Файл | Назначение | Кто читает автоматически |
|---|---|---|
| [AGENTS.md](../AGENTS.md) | Базовые правила разработки, принципы offline-first и UX-ограничения | Codex, Cursor, большинство coding-агентов |
| [CLAUDE.md](../CLAUDE.md) | Короткая точка входа со ссылками на все правила и скиллы | Claude Code |
| [GEMINI.md](../GEMINI.md) | Те же правила в формате для Gemini | Gemini CLI, Antigravity |
| [ANTIGRAVITY_HANDOFF.md](../ANTIGRAVITY_HANDOFF.md) | Передаточный документ (handoff): цели, архитектура, этапы пересборки | Любая новая модель перед стартом работы |
| [DOCS.md](../DOCS.md) | Продуктовая и техническая документация | Человек и AI-агенты для общего контекста |
| [backend/README.md](../backend/README.md) | Документация серверной части (Node.js 20 + Fastify + TypeScript + PostgreSQL) | Агент при работе с `backend/` |

### Локальный плагин `.agents/plugins/tvoy-ritm-agent/`
Специализированный плагин проекта. **Все его файлы уже лежат внутри репозитория** (не в глобальном профиле пользователя).

| Путь | Что внутри |
|---|---|
| [plugin.json](./plugins/tvoy-ritm-agent/plugin.json) | Паспорт локального плагина `tvoy-ritm-agent` |
| [rules/AGENTS.md](./plugins/tvoy-ritm-agent/rules/AGENTS.md) | Актуальные рабочие правила (общение по-русски без жаргона, обязательное согласование правок до изменения кода, карта скиллов) |
| `skills/*/SKILL.md` | 7 специализированных скиллов (подробно ниже) |

> **Git:** папка `.agents/` и все корневые файлы инструкций хранятся прямо в репозитории и добавлены в Git, чтобы автоматически подтягиваться при клонировании проекта или переходе на другой компьютер.

### Что лежит ВНЕ папки проекта (глобальные настройки Antigravity)
Эти файлы **не специфичны** для «ТВОЙ РИТМ» и относятся к самой программе Antigravity / установленным общим плагинам:
- Глобальный плагин **GitHub** (`%USERPROFILE%\.gemini\config\plugins\github\skills\github\SKILL.md`) — работа с `gh` CLI (PR, issues, GitHub Actions, релизы). При смене среды/модели достаточно локального `git` / установленного `gh` CLI.
- Встроенные системные агенты и скиллы Antigravity (`%USERPROFILE%\.gemini\antigravity\builtin\...`) — служебная часть IDE, переносить в проект не нужно.
- Локальная история сессий Antigravity (`%USERPROFILE%\.gemini\history\tvoy-ritm`) — служебная папка, не влияет на код.

---

## 2. Все скиллы проекта (`tvoy-ritm-agent`) — кто за что отвечает

Отдельных кастомных файлов-субагентов (`agents/*.md`) в проекте **нет**. Специализация реализована через **7 модульных скиллов** — каждая новая модель должна открывать нужный `SKILL.md` перед задачей из соответствующей области.

| Скилл | Файл | За что отвечает | Когда подключать |
|---|---|---|---|
| **Kinetic UI Guard** (`kinetic-ui-guard`) | [SKILL.md](./plugins/tvoy-ritm-agent/skills/kinetic-ui-guard/SKILL.md) | Дизайн-система *Kinetic Rhythm*, темы `male` / `female` через CSS-переменные `data-theme`, вёрстка экранов и плеера `100dvh` без скролла на `360×640 px`, UX-ограничения (приветствие, главная, «Пропустить» слева вверху, YouTube только поиском) | Правки `www/index.html`, `www/css/styles.css`, UI-рендер в `www/js/app.js` |
| **Workouts & Achievements** (`workouts-and-achievements`) | [SKILL.md](./plugins/tvoy-ritm-agent/skills/workouts-and-achievements/SKILL.md) | Каталог упражнений, матрица 72 программ, разминка, 3-фазные SVG-схемы, таймерные упражнения (`isTimed`), замена упражнений, мотивационные фразы, Web Audio API, Wake Lock, 12 достижений, 24 3D PNG-иконки, `<canvas>`-карточки и шеринг | Правки `www/js/exercises-svg.js`, логики тренировок и достижений в `www/js/app.js` |
| **RF Backend & Auth** (`rf-backend-auth`) | [SKILL.md](./plugins/tvoy-ritm-agent/skills/rf-backend-auth/SKILL.md) | Бэкенд в РФ (152-ФЗ, PostgreSQL, JWT), авторизация (VK ID / email+пароль), изоляция данных по `req.user.id`, совместимость offline-first и `localStorage` (`tvoy_ritm_state_v4`), `DELETE /api/account` | Правки `backend/`, `www/js/api.js`, онбординга и авторизации |
| **RuStore Monetization & Security** (`rustore-monetization-security`) | [SKILL.md](./plugins/tvoy-ritm-agent/skills/rustore-monetization-security/SKILL.md) | Оплата и подписки (RuStore Pay / ЮKassa / CloudPayments), серверная проверка оплат и идемпотентные webhook'и, R8/ProGuard, защита от XSS и секретов в клиенте, `allowMixedContent: false` | Правки биллинга (`backend/src/modules/billing.routes.ts`), безопасности, ProGuard |
| **Android, Capacitor & PWA Release** (`android-capacitor-release`) | [SKILL.md](./plugins/tvoy-ritm-agent/skills/android-capacitor-release/SKILL.md) | Capacitor 6, Gradle, `applicationId`, `versionCode`/`versionName`, релизный keystore в GitHub Secrets, CI/CD (`.github/workflows/build-apk.yml`, `deploy-pages.yml`), PWA Service Worker (`www/sw.js`) | Сборка APK/AAB, обновление иконок, конфигов Android, CI/CD и `sw.js` |
| **RuStore Compliance & QA** (`rustore-compliance-qa`) | [SKILL.md](./plugins/tvoy-ritm-agent/skills/rustore-compliance-qa/SKILL.md) | Требования модерации RuStore и 152-ФЗ (Политика конфиденциальности, Оферта, отказ от мед. ответственности, удаление аккаунта), полный регрессионный чеклист перед релизом | Правки `www/legal/*`, сценария удаления аккаунта, проверка перед релизом |
| **SEO / ASO RuStore** (`seo-aso-rustore`) | [SKILL.md](./plugins/tvoy-ritm-agent/skills/seo-aso-rustore/SKILL.md) | Тексты и ключевые слова для карточки в RuStore, подписи скриншотов, ответы на отзывы, органический рост и web SEO | Подготовка описания в RuStore, лендинга и SEO-материалов |

---

## 3. Агенты среды (встроенные роли Antigravity)

Если работа идёт в Antigravity, помимо скиллов доступны встроенные системные агенты (они относятся к самой IDE и не хранятся в проекте):

| Агент | За что отвечает |
|---|---|
| **Основной агент (координатор)** | Ведёт диалог с владельцем, читает правила и нужные `SKILL.md`, согласует план до правок кода, вносит изменения и проверяет результат |
| `research` | Только чтение: быстрый поиск и разбор больших кусков кодовой базы без засорения основного контекста |
| `browser` | Работа в живом браузере: клики, формы, визуальная проверка вёрстки, экранов и веб-приложения |
| `image-generator` | Генерация и редактирование изображений по описанию |
| `self` | Отдельная копия основного агента с теми же инструментами для параллельной изолированной задачи |

При подключении **другой модели/среды** (где нет этих встроенных агентов) ту же работу выполняет сама модель напрямую, опираясь на файлы правил и таблицу 7 скиллов из раздела 2.

---

## 4. Актуальные факты архитектуры (краткая сводка)

Все корневые файлы (`AGENTS.md`, `CLAUDE.md`, `GEMINI.md`, `ANTIGRAVITY_HANDOFF.md`, `DOCS.md`) и скиллы синхронизированы с реальным кодом:

- **Бэкенд и клиент API:** собственный российский бэкенд в `backend/` (Node.js 20 + Fastify + TypeScript + PostgreSQL, Amvera, `amvera.yml`, 152-ФЗ) и клиент `www/js/api.js` (префикс `/api/v1`, `/health`). Старых `www/js/cloud.js` (Supabase) и `profiles/*.js` в проекте нет.
- **Подключённые скрипты в `www/index.html`:** `js/api.js`, `js/exercises-svg.js`, `js/app.js`. (Файлы `achievements.js`, `illustrations.js`, `phrases.js`, `programs.js` в `www/js/` по-прежнему не подключены — всегда сверяйтесь с `www/index.html`.)
- **Авторизация и монетизация:** VK ID (OAuth 2.1 + PKCE), резервный вход email+пароль, админ-панель (`www/admin/index.html`, исключается из Android APK/AAB), интеграция ЮKassa с webhook (`backend/src/modules/billing.routes.ts`) и эндпоинт проверки RuStore Pay (`POST /api/v1/billing/rustore/verify`).
- **Юридические страницы и удаление аккаунта:** `www/legal/privacy.html`, `www/legal/terms.html`, `www/legal/medical.html`, модалка `#modal-delete-account` и `DELETE /api/v1/account`.
- **Android / Capacitor:** `appId` — `ru.tvoyritm.app`, `allowMixedContent: false` в `capacitor.config.json`, `minifyEnabled true` и `shrinkResources true` в `android/app/build.gradle`.
- **PWA Service Worker:** `CACHE_NAME = 'tvoy-ritm-v4'` в `www/sw.js` (кэширует `js/api.js`).
- **Достижения:** 12 достижений и 24 3D PNG-иконки (`www/icons/achievements/{male,female}/`).
- **Ключ локального хранилища:** `STORAGE_KEY = 'tvoy_ritm_state_v4'` (в `www/js/api.js`).

---

## 5. Готовый стартовый промпт для любой другой модели

Скопируй и отправь этот текст в начале нового чата с другой моделью (при условии, что у неё есть доступ к папке `c:\Тренировки\tvoy-ritm`):

```text
Ты работаешь над проектом «ТВОЙ РИТМ» (PWA + Android Capacitor 6 + Node.js/Fastify/PostgreSQL бэкенд в РФ).
Владелец проекта — не разработчик: отвечай по-русски, просто и без лишнего жаргона.

Перед любыми действиями прочитай:
1. .agents/README.md (карта всех инструкций, скиллов и актуальные поправки по коду)
2. .agents/plugins/tvoy-ritm-agent/rules/AGENTS.md
3. AGENTS.md и ANTIGRAVITY_HANDOFF.md
4. Для конкретной задачи открой профильный SKILL.md из .agents/plugins/tvoy-ritm-agent/skills/

Обязательное правило: перед изменением любого кода сначала кратко опиши план доработок и дождись моего подтверждения («ок», «да», «делай»). После правок сам запускай проверки (синтаксис, тесты, ссылки, git diff).
```
