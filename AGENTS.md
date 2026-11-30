# AGENTS.md — память проекта Mimimimetr Frontend

Читается агентом автоматически. Полный гайд по бэкенду, API и общим правилам —
в `AGENTS.md` репозитория https://github.com/Had0w/mimimimetr.

## Что это

SPA-фронтенд для Mimimimetr: регистрация, пары котиков, голосование, топ-10.
Работает поверх REST API бэкенда (`/mimimimetr/api`), авторизация — сессия + CSRF.

## Стек

- React 18, TypeScript (strict), Vite 5, Tailwind CSS 3, react-router-dom 6
- Без UI-китов и стейт-менеджеров: контекст + хуки
- Node.js 26 LTS установлен портативно в `%LOCALAPPDATA%\nodejs`

## Команды (Windows / PowerShell)

```powershell
$env:Path = "$env:LOCALAPPDATA\nodejs;" + $env:Path
npm.cmd install
npm.cmd run dev      # http://localhost:5173
npm.cmd run build    # tsc --noEmit && vite build
npm.cmd run preview
```

Вызывать именно `npm.cmd`: политика PowerShell блокирует `npm.ps1`.
Перед `dev` бэкенд должен работать на `:8080` с профилем `dev`.

## Структура

```
src/
  api/client.ts        — единая fetch-обёртка: CSRF, ошибки, эндпоинты
  api/types.ts         — Cat, Pair, User
  auth/AuthContext.tsx — пользователь, login/register/logout
  components/          — Layout, CatCard, ProgressBar, TopList
  pages/               — LoginPage, RegisterPage, VotePage, TopPage
  App.tsx              — роутинг + RequireAuth
  index.css            — Tailwind + базовые классы
```

## Правила кода

- Функциональные компоненты и хуки, `any` не использовать.
- Все HTTP-запросы — только через `api/client.ts`, типы — в `api/types.ts`.
- Приватные страницы — через `<RequireAuth>`, сессия — в `AuthContext`.
- Токены не хранить в `localStorage`; только session-cookie + заголовок `X-XSRF-TOKEN`.
- Ошибки — текстом в форме, без `alert`.
- Тексты интерфейса — по-русски, тон дружелюбный; идентификаторы — по-английски.

## Визуальный язык

- Светлая «кремовая» тема, крупные скругления, мягкие тени, много воздуха.
- Палитра: `cream #FFF9F2`, `ink #201A17`, `coral #FF6B5E`, `peach #FFB59E`,
  `mint #7BD3B6`, `butter #FFE08A`; тени `shadow-card` / `shadow-soft`.
- Готовые классы в `index.css`: `.btn`, `.btn-primary`, `.btn-ghost`, `.field`.
- Карточки котов: фото 4:5, бейдж-цифра, сердечко с популярностью, hover-подъём.
- Обязательны `focus-visible`-кольца, адаптивность, горячие клавиши `1`/`2`.

## Грабли

1. CSRF-cookie `XSRF-TOKEN` удаляется при выходе — клиент добирает токен через
   GET `/api/auth/me`, иначе первый POST получает `403`.
2. Vite проксирует `/mimimimetr` на `:8080`; cookie сессии живут с `path=/`.
3. npm 11 блокирует install-скрипты; разрешение для `esbuild` уже в `package.json` (`allowScripts`).
4. В dev-консоли `401` от `/auth/me` до входа — это норма, не ошибка.

## Git

- Ветки `feat/...`, `fix/...`, `docs/...`, мерж через PR.
- Коммиты по-английски: `feat:`, `fix:`, `docs:`, `refactor:`.
- Почта — только noreply (`67383806+Had0w@users.noreply.github.com`).
- Не коммитить `node_modules/`, `dist/`, `.vite/`, `*.local`.

## Ближайшие задачи

1. Production-сборка и раздача из Spring Boot или nginx.
2. CI (GitHub Actions): `npm run build` на каждый PR.
3. Тесты компонентов (Vitest + Testing Library) — пока их нет.
4. Тёмная тема и звуки/анимации выбора — по желанию.
