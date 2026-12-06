# ДЗ 3.3. API Yandex ID

Авторизация через Яндекс ID с помощью [passport-yandex](https://www.passportjs.org/packages/passport-yandex/).

## Роуты

| Метод | URL | Действие |
| --- | --- | --- |
| GET | `/profile` | Страница профиля |
| GET | `/login` | Авторизация пользователя |
| GET | `/logout` | Выход из системы |

Также реализовано: `/` — главная страница, `/auth/yandex`, `/auth/yandex/callback` — OAuth-обработка.

## Запуск

1. Создать приложение на [oauth.yandex.ru](https://oauth.yandex.ru/client/new)
   (платформа «Веб-сервисы», Redirect URI: `http://127.0.0.1:3000/auth/yandex/callback`).
2. Скопировать `.env.example` в `.env` и заполнить `YANDEX_CLIENT_ID`, `YANDEX_CLIENT_SECRET`.
3. `npm install && npm run dev` → http://127.0.0.1:3000
