import type { EBrandCategory } from "@/core/enums";
import type { IBrand } from "@/interfaces";

import { useReadBrandsInfiniteQuery } from "@/core/api";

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
