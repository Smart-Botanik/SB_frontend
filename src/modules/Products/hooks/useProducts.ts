import { useEffect } from "react";

import type { EProductCategory } from "@/core/enums";
import type { IProduct } from "@/interfaces";
import { useRootMstStore } from "@/core/store-mst/provider";

/** Wrap consumer in `observer()` for reactive updates. */
export const useProducts = (query: string, category: EProductCategory, brandId: string) => {
  const catalog = useRootMstStore().catalog;

  useEffect(() => {
    void catalog.fetchProductsPage(query, category, brandId, 1);
  }, [catalog, query, category, brandId]);

  const fetchNextPage = () => {
    if (catalog.isProductsLastPage || catalog.productsUi.isLoading) {
      return;
    }

    void catalog.fetchProductsPage(
      query,
      category,
      brandId,
      catalog.productsUi.page + 1,
    );
  };

  return {
    products: [...catalog.productsItems] as IProduct[],
    isLoading: catalog.productsUi.isLoading,
    isLastPage: catalog.isProductsLastPage,
    fetchNextPage,
  };
};
