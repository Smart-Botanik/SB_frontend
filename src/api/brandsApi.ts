import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

import { brandsService } from "@/services";

import type { IBrand, IReadBrandsDto, IPagination } from "@/interfaces";

const PAGE_OFFSET = 30;

export const brandsApi = createApi({
  reducerPath: "brandsApi",
  baseQuery: fetchBaseQuery(),
  tagTypes: ["Brands"],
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
      queryFn: ({ queryArg }) => {
        return brandsService
          .getBrands(queryArg)
          .then((data) => ({ data }))
          .catch((error) => ({ error }));
      },
      providesTags: (result) =>
        result
          ? [
              ...result.pages
                .flat()
                .map(({ id }) => ({ type: "Brands", id } as const)),
              { type: "Brands", id: "LIST" },
            ]
          : [{ type: "Brands", id: "LIST" }],
    }),
    // readBrands: build.query<IBrand[], IReadBrandsDto>({
    //   queryFn: async (data) => {
    //     return brandsService
    //       .getBrands(data)
    //       .then((data) => {
    //         return { data };
    //       })
    //       .catch((error) => {
    //         return { error };
    //       });
    //   },
    //   providesTags: (result) =>
    //     result
    //       ? [
    //           ...result.map(({ id }) => ({ type: "Brands", id } as const)),
    //           { type: "Brands", id: "LIST" },
    //         ]
    //       : [{ type: "Brands", id: "LIST" }],
    // }),
  }),
});

export const { useReadBrandsInfiniteQuery } = brandsApi;
