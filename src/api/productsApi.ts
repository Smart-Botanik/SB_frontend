import { api } from "./api";
import { READ_PRODUCTS_QUERY, READ_PRODUCT_QUERY } from "./graphqlQueries";

import type {
  IPagination,
  IReadProductsDto,
  IGetProductsDtoResponse,
  IGetProductPreviewDtoResponse,
  TPaginationParams,
} from "@/interfaces";

const PAGE_OFFSET = 30;

const productsApi = api.injectEndpoints({
  endpoints: build => ({
    getProductPreview: build.query<IGetProductPreviewDtoResponse, string>({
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
    }),
    readProducts: build.infiniteQuery<IGetProductsDtoResponse, IReadProductsDto, TPaginationParams>(
      {
        infiniteQueryOptions: {
          initialPageParam: {
            page: 1,
            pageSize: PAGE_OFFSET,
          },
          getNextPageParam: (lastPage, allPages, lastPageParam) => {
            const nextPage = lastPageParam.page + 1;
            const totalPages = lastPage.data.products.meta.pagination.pageCount;

            if (nextPage > totalPages) {
              return undefined; // Нет следующей страницы
            }

            return {
              page: nextPage,
              pageSize: PAGE_OFFSET,
            };
          },
        },
        query: ({ pageParam, queryArg: { category, query } }) => {
          return {
            url: "",
            method: "POST",
            body: {
              query: READ_PRODUCTS_QUERY,
              variables: {
                pagination: pageParam,
                category,
                query,
              },
            },
          };
        },
      }
    ),
  }),
});

// export const productsApi = createApi({
//   reducerPath: "productsApi",
//   baseQuery: fetchBaseQuery(),
//   tagTypes: ["Products", "Product"],
//   endpoints: (build) => ({
//     getProductPreview: build.query<IProductPreview, string>({
//       queryFn: (productId) => {
//         return productsService
//           .getProductPreview(productId)
//           .then((data) => ({ data }))
//           .catch((error) => ({ error }));
//       },
//       providesTags: (result, error, productId) => [
//         { type: "Product", id: productId },
//       ],
//     }),
//     readProducts: build.infiniteQuery<
//       IProduct[],
//       IReadProductsDto,
//       IPagination
//     >({
//       infiniteQueryOptions: {
//         initialPageParam: {
//           start: 0,
//           limit: PAGE_OFFSET,
//         },
//         getNextPageParam: (lastPage, allPages, lastPageParam) => ({
//           start: lastPageParam.start + PAGE_OFFSET,
//           limit: PAGE_OFFSET,
//         }),
//       },
//       queryFn: async (data) => {
//         return productsService
//           .getProducts(data.queryArg, data.pageParam)
//           .then((data) => {
//             return { data };
//           })
//           .catch((error) => {
//             return { error };
//           });
//       },
//       providesTags: (result) =>
//         result
//           ? [
//               ...result.pages
//                 .flat()
//                 .map(({ id }) => ({ type: "Products", id } as const)),
//               { type: "Products", id: "LIST" },
//             ]
//           : [{ type: "Products", id: "LIST" }],
//     }),
//   }),
// });

export const { useReadProductsInfiniteQuery, useGetProductPreviewQuery } = productsApi;
