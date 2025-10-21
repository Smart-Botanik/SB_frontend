import { useReadBrandsInfiniteQuery } from "../api";

import type { IBrand, IPagination } from "../interfaces";
import type { EBrandCategory } from "@/enums";

function calculateLastPage(total: number, pageSize: number) {
  if (total <= 0) {
    return 0; // Если элементов нет, страниц тоже нет
  }
  // Используем Math.ceil() для округления вверх
  return Math.ceil(total / pageSize);
}

export const useBrands = (query: string, category: EBrandCategory) => {
  const { data, isLoading, fetchNextPage } = useReadBrandsInfiniteQuery({
    query,
    category,
  });

  const brands = data?.pages.reduce((acc, cur) => [...acc, ...cur.brands], [] as IBrand[]);
  const pagination = data?.pages.at(-1)?.pagination;
  const page = pagination?.page ?? 0;
  const pageCount = pagination?.pageCount ?? 0;

  const isLastPage = (data?.pages?.length ?? 0) > 0 && page >= pageCount;

  return {
    isLoading,
    brands,
    isLastPage,
    fetchNextPage,
  };
};
