import { useEffect } from "react";

import type { EBrandCategory } from "@/core/enums";
import type { IBrand } from "@/interfaces";
import { useRootMstStore } from "@/core/store-mst/provider";

/** Wrap consumer in `observer()` for reactive updates. */
export const useBrands = (query: string, category: EBrandCategory) => {
  const catalog = useRootMstStore().catalog;

  useEffect(() => {
    void catalog.fetchBrandsPage(query, category, 1);
  }, [catalog, query, category]);

  const fetchNextPage = () => {
    if (catalog.isBrandsLastPage || catalog.brandsUi.isLoading) {
      return;
    }

    void catalog.fetchBrandsPage(query, category, catalog.brandsUi.page + 1);
  };

  return {
    isLoading: catalog.brandsUi.isLoading,
    brands: [...catalog.brandsItems] as IBrand[],
    isLastPage: catalog.isBrandsLastPage,
    fetchNextPage,
  };
};
