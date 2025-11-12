// Примеры использования GraphQL пагинации

import { useGetDiariesPreviewsQuery } from "../diariesApi";
import { useReadBrandsInfiniteQuery } from "../brandsApi";
import { useReadProductsInfiniteQuery } from "../productsApi";
import { useReadNotesQuery } from "../notesApi";

// Пример 1: Простая пагинация для дневников
export const useDiariesPaginationExample = () => {
  const { data, isLoading, error } = useGetDiariesPreviewsQuery({
    page: 1,
    pageSize: 10,
  });

  return {
    diaries: data?.diaries || [],
    pagination: data?.pagination,
    isLoading,
    error,
  };
};

// Пример 2: Бесконечная прокрутка для брендов
export const useBrandsInfiniteScrollExample = () => {
  const { data, fetchNextPage, hasNextPage, isFetchingNextPage, isLoading, error } =
    useReadBrandsInfiniteQuery({
      query: "",
      category: undefined,
    });

  const allBrands = data?.pages.flatMap(page => page.data.brands.data) || [];

  return {
    brands: allBrands,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
    isLoading,
    error,
  };
};

// Пример 3: Бесконечная прокрутка для продуктов
export const useProductsInfiniteScrollExample = () => {
  const { data, fetchNextPage, hasNextPage, isFetchingNextPage, isLoading, error } =
    useReadProductsInfiniteQuery({
      brandId: "",
      query: "",
      category: "lamp" as any,
    });

  const allProducts = data?.pages.flatMap(page => page.data.products.data) || [];

  return {
    products: allProducts,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
    isLoading,
    error,
  };
};

// Пример 4: Пагинация для заметок
export const useNotesPaginationExample = (diaryId: string) => {
  const { data, isLoading, error } = useReadNotesQuery({
    diaryId,
    pagination: {
      page: 1,
      pageSize: 20,
    },
  });

  return {
    notes: data || [],
    isLoading,
    error,
  };
};

// Пример 5: Утилита для создания параметров пагинации
export const createPaginationParams = (page: number, pageSize: number = 10) => ({
  page,
  pageSize,
});

// Пример 6: Утилита для проверки наличия следующей страницы
export const hasNextPage = (pagination: any) => {
  return pagination && pagination.page < pagination.pageCount;
};

// Пример 7: Утилита для получения следующей страницы
export const getNextPageParams = (currentPagination: any) => {
  if (!hasNextPage(currentPagination)) {
    return null;
  }

  return {
    page: currentPagination.page + 1,
    pageSize: currentPagination.pageSize,
  };
};





















