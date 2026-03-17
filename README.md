# Угадай число (React + Vite)

Небольшая браузерная игра: нужно угадать число от 1 до 100. Есть история попыток и лучший результат (сохраняется в `localStorage`).

## Демо (GitHub Pages)

Проект настроен на автодеплой в GitHub Pages через GitHub Actions (`.github/workflows/deploy.yml`).

Чтобы включить Pages:

- **Settings → Pages**
- **Build and deployment → Source: GitHub Actions**

После пуша в `main` сайт будет опубликован.

## Локальный запуск

```bash
npm ci
npm run dev
```

## Сборка

```bash
npm run build
npm run preview
```

## Техстек

- React
- Vite
- ESLint
