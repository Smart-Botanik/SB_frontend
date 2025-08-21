import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

import { productsService } from "@/services";

import type {
  IPagination,
  IProduct,
  IProductPreview,
  IReadProductsDto,
} from "@/interfaces";

const PAGE_OFFSET = 30;

export const productsApi = createApi({
  reducerPath: "productsApi",
  baseQuery: fetchBaseQuery(),
  tagTypes: ["Products", "Product"],
  endpoints: (build) => ({
    getProductPreview: build.query<IProductPreview, string>({
      queryFn: (productId) => {
        return productsService
          .getProductPreview(productId)
          .then((data) => ({ data }))
          .catch((error) => ({ error }));
      },
      providesTags: (result, error, productId) => [
        { type: "Product", id: productId },
      ],
    }),
    readProducts: build.infiniteQuery<
      IProduct[],
      IReadProductsDto,
      IPagination
    >({
      infiniteQueryOptions: {
        initialPageParam: {
          start: 0,
          limit: PAGE_OFFSET,
        },
        getNextPageParam: (lastPage, allPages, lastPageParam) => ({
          start: lastPageParam.start + PAGE_OFFSET,
          limit: PAGE_OFFSET,
        }),
      },
      queryFn: async (data) => {
        return productsService
          .getProducts(data.queryArg, data.pageParam)
          .then((data) => {
            return { data };
          })
          .catch((error) => {
            return { error };
          });
      },
      providesTags: (result) =>
        result
          ? [
              ...result.pages
                .flat()
                .map(({ id }) => ({ type: "Products", id } as const)),
              { type: "Products", id: "LIST" },
            ]
          : [{ type: "Products", id: "LIST" }],
    }),
  }),
});

export const { useReadProductsInfiniteQuery, useGetProductPreviewQuery } =
  productsApi;
