import { api } from "./api";
import { READ_BRANDS_QUERY } from "./graphqlQueries";

import type {
  IBrand,
  IReadBrandsDto,
  IGraphQLPaginationArg,
  IReadBrandsResponseDto,
} from "@/interfaces";

const PAGE_OFFSET = 30;

const brandsApi = api.injectEndpoints({
  endpoints: build => ({
    readBrands: build.infiniteQuery<IReadBrandsResponseDto, IReadBrandsDto, IGraphQLPaginationArg>({
      infiniteQueryOptions: {
        initialPageParam: {
          page: 1,
          limit: PAGE_OFFSET,
        },
        getNextPageParam: (lastPage, allPages, lastPageParam) => {
          const nextPage = lastPageParam.page + 1;
          const totalPages = lastPage.data.brands.meta.pagination.pageCount;

          if (nextPage > totalPages) {
            return undefined; // Нет следующей страницы
          }

          return {
            page: nextPage,
            limit: PAGE_OFFSET,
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
    }),
  }),
});

export const { useReadBrandsInfiniteQuery } = brandsApi;
