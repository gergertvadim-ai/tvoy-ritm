---
name: rustore-monetization-security
description: >-
  Use this skill when implementing Stage 2 of the commercial rebuild of «ТВОЙ РИТМ»:
  RuStore Pay SDK or Russian acquiring (YooKassa / CloudPayments), server-side subscription
  verification, payment webhooks, ProGuard/R8 obfuscation for Android release builds, or
  client-side security hardening.
---

# RuStore Monetization & Security

Руководство по Этапу 2: безопасная оплата подписок и защита релизной сборки.

## Монетизация (только с серверной проверкой)
- Подключено: **ЮKassa** (`POST /api/v1/billing/yookassa/create`, `POST /api/v1/billing/yookassa/webhook`) и серверная проверка **RuStore Pay** (`POST /api/v1/billing/rustore/verify`).
- **Главное правило:** клиент **не имеет права** сам активировать платную подписку флагом в `localStorage`.
  - Статус подписки хранится в PostgreSQL (`subscriptions` / `entitlements`) и проверяется на бэкенде.
  - Webhook от платёжного провайдера проверяет подпись/секрет и обрабатывается **идемпотентно** (повторный webhook не продлевает подписку дважды).
  - Клиент может кэшировать статус подписки (с датой окончания и последней проверки) для мягкого offline-доступа к уже купленным тренировкам, но не как источник истины для сервера.
- При работе с RuStore Pay обязательно проверять платёж через серверное API RuStore по токену покупки, а не только по callback на устройстве.

## Безопасность клиента и Android
1. **Защита от XSS:** безопасно экранировать пользовательский ввод (имя, `guiltyPleasure`, названия заметок) при выводе в DOM (`textContent` вместо `innerHTML`). Не возвращать `document.write`.
2. **Сеть:** в `capacitor.config.json` уже установлено `allowMixedContent: false` — сохранять это значение и использовать только HTTPS на проде.
3. **ProGuard / R8:** в `android/app/build.gradle` уже включены `minifyEnabled true` и `shrinkResources true` для `buildTypes.release`. При добавлении новых Capacitor/RuStore SDK обязательно обновлять `proguard-rules.pro` и тестировать именно релизную сборку, а не только `debug`.
4. **Секреты:** никаких приватных ключей платёжных систем, RuStore API-ключей и keystore-паролей в `www/` или git. Использовать `.env` на сервере и GitHub Secrets в CI.

## Проверка перед завершением
1. Убедись, что подмена значения в `localStorage` не открывает серверные платные эндпоинты.
2. Проверь идемпотентность обработки webhook (повторный запрос с тем же ID платежа возвращает 200 без дублирования).
3. Проверь, что в `www/` нет приватных ключей и неэкранированного вывода пользовательских строк.
4. После включения `minifyEnabled true` обязательно проверь сборку релизного APK/AAB и работу шеринга достижений.
