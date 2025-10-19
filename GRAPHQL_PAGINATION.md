# GraphQL Пагинация в Growing App

## Обзор

В проекте реализована поддержка пагинации для GraphQL запросов с использованием Strapi. Все запросы теперь возвращают структуру с `data` и `meta.pagination`.

## Структура ответа

```typescript
interface IGraphQLResponse<T> {
  data: T[];
  meta: {
    pagination: {
      total: number;      // Общее количество записей
      page: number;       // Текущая страница
      pageSize: number;   // Размер страницы
      pageCount: number;  // Общее количество страниц
    };
  };
}
```

## Параметры пагинации

```typescript
interface IGraphQLPaginationArg {
  page?: number;      // Номер страницы (начиная с 1)
  pageSize?: number;  // Размер страницы
  start?: number;     // Альтернативный способ - начальный индекс
  limit?: number;     // Альтернативный способ - лимит записей
}
```

## Обновленные API

### 1. Diaries API

```typescript
// Простая пагинация
const { data, isLoading } = useGetDiariesPreviewsQuery({
  page: 1,
  pageSize: 10
});

// Структура ответа
{
  diaries: IDiaryPreview[],
  pagination: IPaginationMeta
}
```

### 2. Brands API

```typescript
// Бесконечная прокрутка
const {
  data,
  fetchNextPage,
  hasNextPage,
  isFetchingNextPage
} = useReadBrandsInfiniteQuery({
  query: '',
  category: undefined
});

// Структура ответа
{
  data: {
    brands: IGraphQLResponse<IBrandDto>
  }
}
```

### 3. Products API

```typescript
// Бесконечная прокрутка
const {
  data,
  fetchNextPage,
  hasNextPage
} = useReadProductsInfiniteQuery({
  brandId: '',
  query: '',
  category: 'lamp'
});
```

### 4. Notes API

```typescript
// Простая пагинация
const { data } = useReadNotesQuery({
  diaryId: 'diary-id',
  pagination: {
    page: 1,
    pageSize: 20
  }
});
```

## Примеры использования

### Простая пагинация

```typescript
import { useGetDiariesPreviewsQuery } from '@/api/diariesApi';

const DiariesList = () => {
  const [currentPage, setCurrentPage] = useState(1);
  const pageSize = 10;

  const { data, isLoading } = useGetDiariesPreviewsQuery({
    page: currentPage,
    pageSize
  });

  const handleNextPage = () => {
    if (data?.pagination && currentPage < data.pagination.pageCount) {
      setCurrentPage(currentPage + 1);
    }
  };

  const handlePrevPage = () => {
    if (currentPage > 1) {
      setCurrentPage(currentPage - 1);
    }
  };

  return (
    <div>
      {data?.diaries.map(diary => (
        <div key={diary.id}>{diary.title}</div>
      ))}
      
      <div>
        <button onClick={handlePrevPage} disabled={currentPage === 1}>
          Предыдущая
        </button>
        <span>Страница {currentPage} из {data?.pagination.pageCount}</span>
        <button 
          onClick={handleNextPage} 
          disabled={!data?.pagination || currentPage >= data.pagination.pageCount}
        >
          Следующая
        </button>
      </div>
    </div>
  );
};
```

### Бесконечная прокрутка

```typescript
import { useReadBrandsInfiniteQuery } from '@/api/brandsApi';

const BrandsList = () => {
  const {
    data,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
    isLoading
  } = useReadBrandsInfiniteQuery({
    query: '',
    category: undefined
  });

  const allBrands = data?.pages.flatMap(page => page.data.brands.data) || [];

  const handleLoadMore = () => {
    if (hasNextPage && !isFetchingNextPage) {
      fetchNextPage();
    }
  };

  return (
    <div>
      {allBrands.map(brand => (
        <div key={brand.documentId}>{brand.name}</div>
      ))}
      
      {hasNextPage && (
        <button onClick={handleLoadMore} disabled={isFetchingNextPage}>
          {isFetchingNextPage ? 'Загрузка...' : 'Загрузить еще'}
        </button>
      )}
    </div>
  );
};
```

## Настройка Strapi

В файле `growing-app-strapi/config/plugins.ts` настроен GraphQL плагин:

```typescript
export default () => ({
  graphql: {
    config: {
      endpoint: '/graphql',
      shadowCRUD: true,
      playgroundAlways: false,
      depthLimit: 7,
      amountLimit: 100,
      apolloServer: {
        tracing: false,
      },
    },
  },
});
```

## Миграция с старой структуры

Если у вас есть код, использующий старую структуру пагинации, обновите его следующим образом:

### Было:
```typescript
const { data } = useGetDiariesPreviewsQuery({ start: 0, limit: 10 });
// data.diaries - массив дневников
```

### Стало:
```typescript
const { data } = useGetDiariesPreviewsQuery({ page: 1, pageSize: 10 });
// data.diaries - массив дневников
// data.pagination - информация о пагинации
```

## Утилиты

В файле `growing-app/src/api/examples/paginationExample.ts` находятся примеры использования и утилиты для работы с пагинацией.

## Примечания

1. Все GraphQL запросы теперь возвращают структуру с `data` и `meta.pagination`
2. Для infinite queries используется `page` и `pageSize` вместо `start` и `limit`
3. Логика `getNextPageParam` обновлена для работы с новой структурой пагинации
4. Все интерфейсы обновлены для поддержки новой структуры ответов

