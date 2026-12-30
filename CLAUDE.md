# CLAUDE.md — Инструкции для Claude Code («ТВОЙ РИТМ»)

Перед началом работы прочитай:
1. [`AGENTS.md`](AGENTS.md) — основные правила, архитектура, UX-ограничения и стиль общения.
2. [`.agents/README.md`](.agents/README.md) — полная карта всех инструкций, скиллов и ролей проекта.
3. [`ANTIGRAVITY_HANDOFF.md`](ANTIGRAVITY_HANDOFF.md) — актуальный статус коммерческой пересборки под РФ (152-ФЗ) и RuStore.
4. [`.agents/plugins/tvoy-ritm-agent/rules/AGENTS.md`](.agents/plugins/tvoy-ritm-agent/rules/AGENTS.md) — расширенные рабочие правила.

## Главное, что важно помнить сразу
- Владелец проекта — не разработчик: общайся **по-русски, просто и без лишнего жаргона**.
- **Обязательное правило:** прежде чем менять любой код, кратко согласуй план правок и дождись явного подтверждения («ок», «да», «делай»).
- После правок сам запускай проверки (синтаксис, тесты, ссылки, `git diff`).
- Для профильных задач открывай нужный `SKILL.md` из `.agents/plugins/tvoy-ritm-agent/skills/`:
  - `kinetic-ui-guard` — UI, темы `male`/`female`, плеер `360×640`.
  - `workouts-and-achievements` — 72 программы, упражнения, SVG, таймеры, 12 достижений, шеринг.
  - `rf-backend-auth` — бэкенд в РФ (152-ФЗ), VK ID / JWT, `www/js/api.js`, `tvoy_ritm_state_v4`.
  - `rustore-monetization-security` — ЮKassa, RuStore Pay, R8/ProGuard, безопасность.
  - `android-capacitor-release` — Capacitor 6, Gradle, keystore, GitHub Actions, `www/sw.js`.
  - `rustore-compliance-qa` — юрдокументы `www/legal/*`, удаление аккаунта, модерация RuStore и QA.
  - `seo-aso-rustore` — тексты и продвижение в RuStore и веб-SEO.
