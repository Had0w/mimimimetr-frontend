# Mimimimetr — фронтенд (SPA)

Отдельный фронтенд для [Mimimimetr](https://github.com/Had0w/mimimimetr):
React 18 + TypeScript + Vite 5 + Tailwind CSS 3.

## Что умеет

- регистрация и вход (сессия + CSRF, без токенов в localStorage);
- голосование за пару котиков с прогресс-баром и горячими клавишами `1` / `2`;
- экран результатов и отдельная страница топ-10;
- кнопка «Играть заново» — новая очередь пар;
- адаптивная вёрстка, светлая «кошачья» тема.

## Запуск

Сначала поднимите бэкенд (профиль `dev`, H2, без PostgreSQL):

```powershell
cd ..\mimimimetr
$env:JAVA_HOME = "C:\Program Files\Eclipse Adoptium\jdk-11.0.33.10001-hotspot"
.\mvnw.cmd spring-boot:run -Dspring-boot.run.profiles=dev
```

Затем фронтенд:

```powershell
npm install
npm run dev
```

Открыть <http://localhost:5173>. Vite проксирует `/mimimimetr/**` на
`http://localhost:8080`, поэтому CORS не нужен.

## Скрипты

| Команда | Что делает |
|---|---|
| `npm run dev` | dev-сервер Vite с HMR |
| `npm run build` | проверка типов + production-сборка в `dist/` |
| `npm run preview` | локальный просмотр собранного бандла |

## Структура

```
src/
  api/client.ts        — fetch-обёртка: CSRF, ошибки, эндпоинты
  api/types.ts         — типы Cat, Pair, User
  auth/AuthContext.tsx — текущий пользователь, login/register/logout
  components/          — Layout, CatCard, ProgressBar, TopList
  pages/               — LoginPage, RegisterPage, VotePage, TopPage
  App.tsx              — роутинг и защита приватных страниц
  index.css            — Tailwind + базовые стили
```

## API

Бэкенд отдаёт JSON по `/mimimimetr/api`: `auth/*`, `pair`, `votes`, `top`,
`restart`. Подробности — в `AGENTS.md` основного репозитория.
