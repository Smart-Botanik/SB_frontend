import { useReadProductsInfiniteQuery } from "../api";

import type { IProduct } from "../interfaces";
import type { EProductCategory } from "@/enums";

import { renameObjKey } from "@/utils";


export const useProducts = (
  query: string,
  category: EProductCategory,
  brandId: string
) => {
  const { data, fetchNextPage, isLoading } = useReadProductsInfiniteQuery({
    brandId,
    category,
    query,
  });

  const products = data?.pages.reduce(
    (acc, cur) => [
      ...acc,
      ...(cur.data.products?.map((product) => {
        return {
          ...renameObjKey(product, "documentId", "id"),
          brand: renameObjKey(product.brand, "documentId", "id"),
        } satisfies IProduct;
      }) || []),
    ],
    [] as IProduct[]
  );

  return { products, isLoading, fetchNextPage };
};
