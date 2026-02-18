import { omit, renameProp } from "../utils";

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
  IBrand,
} from "@/interfaces";

const PAGE_OFFSET = 30;
const PAGE = 1;

const productsApi = api.injectEndpoints({
  endpoints: build => ({
    getProductPreview: build.query<TReadProductPreviewResponse, string>({
      query: productId => {
        return {
          url: "",
          method: "POST",
          body: {
            query: READ_PRODUCT_QUERY,
            variables: {
              documentId: productId,
            },
          },
        };
      },
      transformResponse: (
        response: TReadProductPreviewResponseDto
      ): TReadProductPreviewResponse => {
        const product: IProduct = {
          ...omit(response.data.product, "documentId"),
          id: response.data.product.documentId,
          brand: {
            ...omit(response.data.product.brand, "documentId"),
            id: response.data.product.brand.documentId,
          },
        };

        return { data: { product } };
      },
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
      query: ({ pageParam, queryArg: { category, query, brandId } }) => {
        // Строим фильтры динамически
        const filters: {
          name?: { contains: string };
          category?: { eq: string };
          brand?: { documentId: { eq: string } };
        } = {
          name: { contains: query },
          category: { eq: category },
        };

        // Добавляем фильтр по бренду только если brandId передан и не пустой
        if (brandId) {
          filters.brand = {
            documentId: { eq: brandId },
          };
        }

        return {
          url: "",
          method: "POST",
          body: {
            query: READ_PRODUCTS_QUERY,
            variables: {
              pagination: pageParam,
              filters,
            },
          },
        };
      },
      transformResponse: (response: TReadProductsResponseDto): IReadProductsResponse => {
        return {
          products: response.data.products_connection.nodes.map(product => {
            return {
              ...renameProp(product, "documentId", "id"),
              brand: renameProp(product.brand, "documentId", "id") satisfies IBrand,
            } satisfies IProduct;
          }),
          pagination: response.data.products_connection.pageInfo,
        };
      },
    }),
  }),
});

export const { useReadProductsInfiniteQuery, useGetProductPreviewQuery } = productsApi;
