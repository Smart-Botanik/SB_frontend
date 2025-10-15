import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

import type { ITag } from "@/interfaces";

import { tagsService } from "@/services";


export const tagsApi = createApi({
  reducerPath: "tagsApi",
  baseQuery: fetchBaseQuery(),
  tagTypes: ["Tags"],
  endpoints: (build) => ({
    getTags: build.query<ITag[], void>({
      queryFn: async () => {
        return tagsService
          .getTags()
          .then((data) => {
            return { data };
          })
          .catch((error) => {
            return { error };
          });
      },
      providesTags: (result) =>
        result
          ? [
              ...result.map(({ id }) => ({ type: "Tags", id } as const)),
              { type: "Tags", id: "LIST" },
            ]
          : [{ type: "Tags", id: "LIST" }],
    }),
  }),
});

export const { useGetTagsQuery } = tagsApi;
