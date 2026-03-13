# Car Store

Веб-приложение **Car Store** — магазин автомобилей на Next.js (App Router) и TypeScript.

## Стек

- **Next.js 14** (App Router)
- **TypeScript**
- **Prisma** — ORM для работы с БД
- **PostgreSQL** — база данных

## Структура проекта

```
car-store/
├── app/
│   ├── (auth)/           # Группа маршрутов авторизации
│   │   ├── login/        # Страница входа
│   │   └── signup/       # Страница регистрации
│   ├── desktop-1/        # Рабочий стол 1
│   ├── desktop-2/        # Рабочий стол 2
│   ├── desktop-3/        # Рабочий стол 3
│   ├── layout.tsx        # Корневой layout
│   └── page.tsx          # Главная страница
├── components/           # Переиспользуемые React-компоненты
├── lib/                  # Утилиты и хелперы
├── prisma/               # Схема и миграции БД
├── public/
│   └── images/          # Статические изображения
└── README.md
```

## Маршруты

| Путь          | Описание              |
|---------------|------------------------|
| `/`           | Главная               |
| `/login`      | Вход                  |
| `/signup`     | Регистрация           |
| `/desktop-1`  | Рабочий стол 1        |
| `/desktop-2`  | Рабочий стол 2        |
| `/desktop-3`  | Рабочий стол 3        |

## Запуск

1. Установить зависимости:
   ```bash
   npm install
   ```

2. Настроить PostgreSQL:
   - Установить и запустить PostgreSQL (локально или Docker).
   - Создать базу, например: `createdb car_store`.
   - Скопировать `.env.example` в `.env` и задать `DATABASE_URL`:
     ```
     DATABASE_URL="postgresql://USER:PASSWORD@localhost:5432/car_store?schema=public"
     ```
   - Применить схему: `npm run db:push` (или `npx prisma migrate dev` после добавления моделей).

3. Запустить в режиме разработки:
   ```bash
   npm run dev
   ```

4. Открыть в браузере: [http://localhost:3000](http://localhost:3000).

## Изображения из Figma

Картинки с макета (hero, фото авто) можно выгрузить через Figma API:

1. В `.env` должен быть **FIGMA_ACCESS_TOKEN** (Personal access token из настроек Figma).
2. Скачать структуру файла (один раз или после изменений в макете):
   ```bash
   npm run figma:fetch
   ```
   Создаётся `figma-export.json` (в .gitignore).
3. Скачать изображения в `public/images`:
   ```bash
   npm run figma:images
   ```
   Появятся `hero.png` (фон главного экрана) и `car-card-1.png`, `car-card-2.png`, … (фото для карточек авто). Сайт подхватывает их автоматически.

## Скрипты

- `npm run dev` — сервер разработки
- `npm run build` — сборка для production
- `npm run start` — запуск production-сборки
- `npm run lint` — проверка кода (ESLint)
- `npm run db:generate` — генерация Prisma Client
- `npm run db:push` — применение схемы к БД
- `npm run db:studio` — Prisma Studio для просмотра данных
- `npm run figma:fetch` — выгрузка структуры макета из Figma (нужен FIGMA_ACCESS_TOKEN)
- `npm run figma:images` — скачивание изображений из Figma в `public/images`
