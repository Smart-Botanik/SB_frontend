import { api } from "./api";
import { READ_BRANDS_QUERY } from "./graphqlQueries";

import type {
  IBrand,
  IReadBrandsDto,
  IPagination,
  IReadBrandsResponseDto,
} from "@/interfaces";


const PAGE_OFFSET = 30;

const brandsApi = api.injectEndpoints({
  endpoints: (build) => ({
    readBrands: build.infiniteQuery<
      IReadBrandsResponseDto,
      IReadBrandsDto,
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
