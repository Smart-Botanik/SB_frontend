import { api } from "./api";

import type {
  IBrand,
  IReadBrandsDto,
  IPagination,
  IReadBrandsResponseDto,
} from "@/interfaces";

import { READ_BRANDS_QUERY } from "./graphqlQueries";

const PAGE_OFFSET = 30;

const brandsApi = api.injectEndpoints({
  endpoints: (build) => ({
    readBrands: build.infiniteQuery<IBrand[], IReadBrandsDto, IPagination>({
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
      transformResponse: (response: IReadBrandsResponseDto): IBrand[] => {
        return response.brands.map(({ documentId, ...rest }) => ({
          ...rest,
          id: documentId,
        }));
      },
    }),
  }),
});

export const { useReadBrandsInfiniteQuery } = brandsApi;
