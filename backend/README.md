# Бэкенд «ТВОЙ РИТМ» (РФ, 152-ФЗ, RuStore)

Серверная часть приложения на **Node.js 20 + Fastify + TypeScript + PostgreSQL**.
Хранит весь каталог (99 упражнений, 66 новых 3-фазных SVG-схем, 72 программы, ставки калорий, 200 финальных фраз, достижения), профили пользователей, историю тренировок и проверку подписок **RuStore Pay**.

## Авторизация (149-ФЗ)
- **Основной вход:** **VK ID** (`POST /api/v1/auth/vkid/exchange`, OAuth 2.1 + PKCE через `https://id.vk.ru`).
- **Резервный вход:** `email + password` (`POST /api/v1/auth/register` и `/login`) — для пользователей без VK и тестового аккаунта модератора RuStore.

## Быстрый запуск локально
1. Скопируйте `.env.example` в `.env` и заполните секреты (`JWT_ACCESS_SECRET`, `JWT_REFRESH_SECRET`, при необходимости `VK_CLIENT_ID`).
2. Запустите PostgreSQL + API:
   ```bash
   docker compose up --build
   ```
3. Залейте актуальный каталог прямо из `www/js/`:
   ```bash
   npm run seed
   ```
4. Проверьте работу: `GET http://localhost:3000/health`.

## Сборка и тесты (без БД)
```bash
npm install
npm run build
npm test
```

## Деплой в РФ (Amvera / Timeweb Cloud)
- Создайте проект с **PostgreSQL 16** и Docker-сервисом из папки `backend/`.
- Добавьте переменные окружения из `.env.example` в панели хостинга (**никогда не коммитьте `.env` в Git**).
- При старте контейнера автоматически выполняются миграции `001_init.sql`.
- После первого запуска один раз выполните `npm run seed` (загрузит 99 упражнений, 72 программы и 200+ фраз).
