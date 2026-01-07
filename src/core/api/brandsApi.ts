import { renameProp } from "../utils/renameProp";

import { api } from "./api";
import { READ_BRANDS_QUERY } from "./graphqlQueries";

import type {
  IBrand,
  IReadBrandsDto,
  TReadBrandsResponseDto,
  TPaginationParams,
  TReadBrandsResponse,
} from "@/interfaces";

const PAGE_OFFSET = 30;
const PAGE = 1;

const brandsApi = api.injectEndpoints({
  endpoints: build => ({
    readBrands: build.infiniteQuery<TReadBrandsResponse, IReadBrandsDto, TPaginationParams>({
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
            pageSize: lastPageParam.pageSize,
          };
        },
      },
      query: ({ pageParam, queryArg: { category, query } }) => {
        return {
          url: "",
          method: "POST",
          body: {
            query: READ_BRANDS_QUERY,
            variables: {
              pagination: pageParam,
              category,
              query,
            },
          },
        };
      },
      transformResponse: (response: TReadBrandsResponseDto): TReadBrandsResponse => {
        return {
          brands: response.data.brands_connection.nodes.map(brand => {
            return renameProp(brand, "documentId", "id") satisfies IBrand;
          }),
          pagination: response.data.brands_connection.pageInfo,
        };
      },
    }),
  }),
});

export const { useReadBrandsInfiniteQuery } = brandsApi;
