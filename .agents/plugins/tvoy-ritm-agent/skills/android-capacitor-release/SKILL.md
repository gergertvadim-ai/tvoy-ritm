---
name: android-capacitor-release
description: >-
  Use this skill when building or configuring Android APK/AAB via Capacitor 6 and Gradle,
  updating `capacitor.config.json`, `android/app/build.gradle`, release keystore secrets,
  GitHub Actions workflows (`build-apk.yml`, `deploy-pages.yml`), launcher icons, or the
  PWA Service Worker (`www/sw.js`).
---

# Android, Capacitor 6 & PWA Release

Практические инструкции по сборке, CI/CD и обновлениям PWA/Android для «ТВОЙ РИТМ».

## Ключевые файлы проекта
- `package.json` — Capacitor 6 (`@capacitor/android`, `@capacitor/cli`, `@capacitor/core`, `@capacitor/filesystem`, `@capacitor/share`).
- `capacitor.config.json` — `appId: "ru.tvoyritm.app"`, `appName: "ТВОЙ РИТМ"`, `webDir: "www"`, `android.allowMixedContent: false`.
- `android/app/build.gradle` — `versionCode 1`, `versionName "1.0"`, `minifyEnabled true`, `shrinkResources true` для `release`.
- `.github/workflows/build-apk.yml` — сборка подписанного APK + AAB (с fallback на debug без секретов), исключение `www/admin`, `chmod +x node_modules/.bin/*`, генерация иконок из `www/icons/app-icon.svg` через `rsvg-convert` и экспорт артефакта `rustore-icon-512`.
- `.github/workflows/deploy-pages.yml` — автодеплой `./www` на GitHub Pages.
- `www/sw.js` — Service Worker (`CACHE_NAME = 'tvoy-ritm-v4'`, кэширует `js/api.js`).

## Правила релиза для RuStore
1. **Единый и неизменный `applicationId`:** выбери финальный коммерческий ID (например, `ru.tvoyritm.app`) и **никогда не меняй** после публикации в RuStore. Для каждого обновления увеличивай `versionCode` (+1) и обновляй `versionName`.
2. **Постоянный релизный keystore:**
   - Никогда не коммить `.jks` / `.keystore` и пароли в git.
   - Храни keystore в base64 и пароли (`ANDROID_KEYSTORE_BASE64`, `ANDROID_KEYSTORE_PASSWORD`, `ANDROID_KEY_ALIAS`, `ANDROID_KEY_PASSWORD`) в **GitHub Secrets**.
   - Предупреди владельца о необходимости сохранить резервную копию keystore вне GitHub (потеря = невозможность обновлять приложение в RuStore!).
3. **Синхронизация Capacitor:** после правок в `www/` или добавления плагинов запускай `npx cap sync android`. Не ломай права `chmod +x node_modules/.bin/*` и `chmod +x gradlew` в Linux CI.
4. **Обновление PWA:** при значимых релизах `www/` обновляй `CACHE_NAME` в `www/sw.js` (например, `tvoy-ritm-v2`), чтобы старый кэш корректно очищался при активации.

## Проверка перед завершением
1. Проверь валидность JSON (`capacitor.config.json`, `package.json`, `www/manifest.json`).
2. Проверь YAML-синтаксис и секреты в `.github/workflows/*.yml` (никаких открытых паролей).
3. Убедись, что `applicationId`, `versionCode` и `versionName` согласованы для RuStore-обновления.
4. Если добавлялись нативные плагины, проверь, что `package.json`, `package-lock.json` и `android/` синхронизированы (`npx cap sync android`).
