# Роутинг и URL contract

## Цель

В проекте есть два разных класса «URL»:

1. **UI routes** — пути страниц, которые используются React Router’ом.
2. **Backend endpoints** — пути для запросов к серверу (GraphQL/REST).

Важно держать эти два класса отдельно, чтобы:

- не смешивать page paths и API endpoints в одном модуле;
- иметь **один источник правды** для `<Route path>` и для построения URL через `navigate()`;
- убрать ручные `replace(":id")` и «match*» проверки через `includes()`.

## Текущая точка правды

Единый контракт находится в `src/core/routing/routes.ts`.

### `routePatterns`

Объект со строками паттернов для React Router.

Использование:

- В `App.tsx`:

```tsx
<Route path={routePatterns.diary + "/*"} element={<DiaryPage />} />
```

### `routes`

Набор функций (builder), который строит «готовые» URL.

Использование:

```ts
import { routes } from "@/core/routing/routes";

navigate(routes.plant(diaryId, plantId));
```

**Правило:**

- В компонентах/хуках для навигации используем только `routes.*()`.
- В конфигурации `Routes` используем `routePatterns.*`.

### `backendUrls`

Объект с backend endpoints.

Использование:

```ts
import { backendUrls } from "@/core/routing/routes";

fetchBaseQuery({ baseUrl: backendUrls.graphql })
```

Примеры:

- `backendUrls.graphql` — gateway URL GraphQL.
- `backendUrls.upload` — REST endpoint для загрузки файлов.
- `backendUrls.auth.*` — auth endpoints.

## Что делать со старым `core/urls.ts`

`src/core/urls.ts` теперь рассматривается как **deprecated shim**. Он не должен быть источником UI routes.

Если где-то ещё остались импорты из `@/core/urls`:

- UI пути заменить на `routes/routePatterns`.
- API endpoints заменить на `backendUrls`.
- storage keys заменить на `core/constants`.

## Добавление новых страниц

1. Добавь новый паттерн в `routePatterns`.
2. Добавь builder функцию в `routes` (если путь параметризованный).
3. Используй `routePatterns` в `App.tsx`.
4. Используй `routes` в навигации.

## Добавление нового backend endpoint

1. Добавь путь в `backendUrls`.
2. Используй только `backendUrls.*` в API слое.

