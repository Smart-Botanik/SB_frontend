import { api } from "./api";
import { READ_BRANDS_QUERY } from "./queries/brands";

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
              limit: pageParam.pageSize,
              offset: (pageParam.page - 1) * pageParam.pageSize,
              category,
              query,
            },
          },
        };
      },
      transformResponse: (response: TReadBrandsResponseDto): TReadBrandsResponse => {
        const total = (response as any)?.data?.brands?.total ?? 0;
        const pageSize = PAGE_OFFSET;
        const page =
          Math.floor(((response as any)?.data?.brands?.items?.length ?? 0) / pageSize) + 1;
        const pageCount = Math.ceil(total / pageSize);

        return {
          brands: (response as any).data.brands.items.map((brand: any) => {
            return {
              ...brand,
              avatar: brand.avatar || { url: "" }, // Обрабатываем случай когда avatar = null
            } satisfies IBrand;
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

export const { useReadBrandsInfiniteQuery } = brandsApi;
