import type { EProductCategory } from "@/core/enums";

import { useReadProductsInfiniteQuery } from "@/core/api";

export const useProducts = (query: string, category: EProductCategory, brandId: string) => {
  const { data, fetchNextPage, isLoading } = useReadProductsInfiniteQuery({
    brandId,
    category,
    query,
  });

  const products = data?.pages.flatMap(page => page.products);
  const pagination = data?.pages.at(-1)?.pagination;
  const page = pagination?.page ?? 0;
  const pageCount = pagination?.pageCount ?? 0;
  const isLastPage = (data?.pages?.length ?? 0) > 0 && page >= pageCount;

  return { products, isLoading, isLastPage, fetchNextPage };
};
