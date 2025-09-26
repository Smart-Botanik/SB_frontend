import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import { graphqlRequestBaseQuery } from "@rtk-query/graphql-request-base-query";
import { gql } from "graphql-request";

import { brandsService } from "@/services";

import type { IBrand, IReadBrandsDto, IPagination } from "@/interfaces";
import { authTransport } from "./authTransport";

const PAGE_OFFSET = 30;

export const brandsApiGrphql = createApi({
  reducerPath: "brandsApiGrphql",
  baseQuery: graphqlRequestBaseQuery({
    url: "/graphql",
    prepareHeaders: (headers) => {
      const token = authTransport.getToken();

      headers.set("Content-Type", "application/json");

      if (token.accessToken) {
        // 3. Формат 'Bearer <token>'
        headers.set("Authorization", `Bearer ${token.accessToken}`);
      }

      return headers;
    },
  }),
  // tagTypes: ["Brands"],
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
      query: ({ pageParam, queryArg: { category, query } }) => ({
        document: gql`
          query Query(
            $pagination: PaginationArg
            $category: String
            $query: String
          ) {
            brands(
              pagination: $pagination
              filters: {
                name: { contains: $query }
                category: { eq: $category }
              }
            ) {
              avatar {
                url
              }
              name
              category
              documentId
            }
          }
        `,
        variables: {
          pagination: pageParam,
          category,
          query,
        },
      }),
      transformResponse: (response) => {
        // console.log("args", args);

        return response.brands.map(({ documentId, ...rest }) => ({
          ...rest,
          id: documentId,
        }));
      },
    }),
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
  // }),
});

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
