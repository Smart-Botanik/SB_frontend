import { useReadBrandsInfiniteQuery } from "../api";

import type { IBrand } from "../interfaces";
import type { EBrandCategory } from "@/enums";

export const useBrands = (query: string, category: EBrandCategory) => {
  const { data, isLoading, fetchNextPage } = useReadBrandsInfiniteQuery({
    query,
    category,
  });

  const brands = data?.pages.reduce(
    (acc, cur) => [
      ...acc,
      ...cur.data.brands.map(({ documentId, ...brand }) => ({
        id: documentId,
        ...brand,
      })),
    ],
    [] as IBrand[]
  );

  return {
    isLoading,
    brands,

    fetchNextPage,
  };
};
