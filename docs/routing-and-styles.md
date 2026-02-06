# Routing and Layout Rules

- Outlet используется только в компонентах _Layout_.
- Для вложенных маршрутов используйте Layout-компоненты с `<Outlet />`.

# Debug Styles

- В `frontend/src/styles/debug.scss` добавляем временные стили
  для поиска конфликтующих правил и визуальной диагностики.

# Promise Style in React Handlers

- В колбэках‑хендлерах внутри React придерживаемся promise‑стиля (`.then/.catch/.finally`),
  а не `async/await` на самом обработчике.
- Это упрощает чтение UI‑коллбеков и делает явным обработку цепочки.

Пример:

```tsx
const handleConfirmDeleteDiary = useCallback(() => {
  if (!diaryId) {
    return;
  }

  deleteDiary(diaryId).then(() => {
    resetDeleteDiaryId();
    goToDiariesPage();
  });
}, [deleteDiary, diaryId, resetDeleteDiaryId, goToDiariesPage]);
```

# Query Hooks: UseCreate\*

- В хуках вида `useCreateDiary`, `useCreatePlant`, `useCreateNote` и похожих
  размещаем только логику, связанную с самим запросом и подготовкой данных
  для него.
- Редиректы, навигация, тосты, модальные окна и прочая UI‑обвязка должны быть
  вынесены за пределы хука.
- Если нужно совместить запрос и редирект в одном месте, используем отдельный
  `handler` на уровне компонента: он вызывает хук и затем выполняет редирект.
- Цель: хук остается чистым и переиспользуемым, а побочные эффекты явно
  видны в месте, где они реально используются.

# Dev-only API examples

- `frontend/src/core/api/dev/examples/**` — это dev-утилиты/фабрики данных для локальной разработки.
- Импорты из `@/core/api/dev/examples/**` разрешены только внутри dev-области: `frontend/src/core/api/dev/**`.
- Модуль `@/core/api/dev/**` не должен использоваться из production-кода.
- Dev-модули не должны реэкспортироваться из публичных barrel-файлов (например, `frontend/src/core/api/index.ts`).
