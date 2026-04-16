import { api } from "./api";
import { READ_PRODUCTS_QUERY, READ_PRODUCT_QUERY } from "./queries/products";

import type {
  TReadProductsResponseDto,
  TPaginationParams,
  IReadProductsResponse,
  IReadProductsRequestDto,
  IProduct,
  TReadProductPreviewResponseDto,
  TReadProductPreviewResponse,
} from "@/interfaces";

const PAGE_OFFSET = 30;
const PAGE = 1;

const productsApi = api.injectEndpoints({
  endpoints: build => ({
    readProductsList: build.query<IProduct[], void>({
      query: () => ({
        url: "",
        method: "POST",
        body: {
          query: READ_PRODUCTS_QUERY,
          variables: {
            limit: 100,
            offset: 0,
            query: null,
            category: null,
            brandId: null,
          },
        },
      }),
      transformResponse: (response: TReadProductsResponseDto): IProduct[] =>
        response?.data?.products?.items ?? [],
    }),
    getProductPreview: build.query<TReadProductPreviewResponse, string>({
      query: productId => {
        return {
          url: "",
          method: "POST",
          body: {
            query: READ_PRODUCT_QUERY,
            variables: {
              id: productId,
            },
          },
        };
      },
      transformResponse: (response: TReadProductPreviewResponseDto): TReadProductPreviewResponse =>
        response,
    }),
    readProducts: build.infiniteQuery<
      IReadProductsResponse,
      IReadProductsRequestDto,
      TPaginationParams
    >({
      infiniteQueryOptions: {
        initialPageParam: {
          page: PAGE,
          pageSize: PAGE_OFFSET,
        },
        getNextPageParam: (lastPage, allPages, lastPageParam) => {
          const nextPage = lastPageParam.page + 1;
          const pageCount = lastPage.pagination.pageCount;

          if (nextPage > pageCount) {
            return undefined; // Нет следующей страницы
          }

          return {
            page: nextPage,
            pageSize: PAGE_OFFSET,
          };
        },
      },
      query: ({ pageParam, queryArg: { category, query, brandId } }) => ({
        url: "",
        method: "POST",
        body: {
          query: READ_PRODUCTS_QUERY,
          variables: {
            limit: pageParam.pageSize,
            offset: (pageParam.page - 1) * pageParam.pageSize,
            category,
            query,
            brandId: brandId || null,
          },
        },
      }),
      transformResponse: (response: TReadProductsResponseDto): IReadProductsResponse => {
        const total = (response as any)?.data?.products?.total ?? 0;
        const pageSize = PAGE_OFFSET;
        const page =
          Math.floor(((response as any)?.data?.products?.items?.length ?? 0) / pageSize) + 1;
        const pageCount = Math.ceil(total / pageSize);

        return {
          products: (response as any).data.products.items.map((product: any) => {
            return product satisfies IProduct;
          }),
          pagination: {
            total,
            page,
            pageSize,
            pageCount,
          },
        };
      },
    }),
  }),
});

export const {
  useReadProductsInfiniteQuery,
  useReadProductsListQuery,
  useGetProductPreviewQuery,
} = productsApi;
