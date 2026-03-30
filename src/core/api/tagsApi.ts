import { omit } from "../utils";

import { READ_TAGS_QUERY, READ_TAGS_BY_CATEGORY_QUERY } from "./queries/tags";

import type { ITag, TReadTagsResponseDto } from "@/interfaces";

import { api } from "@/core/api";

export type TTagCategory =
  | "note"
  | "watering"
  | "environment"
  | "training"
  | "measurement"
  | "health";

const tagsApi = api.injectEndpoints({
  endpoints: build => ({
    getTags: build.query<ITag[], void>({
      query: () => ({
        url: "",
        method: "POST",
        body: {
          query: READ_TAGS_QUERY,
          variables: {},
        },
      }),
      transformResponse: (response: TReadTagsResponseDto): ITag[] => {
        return response.data.tags.map(tag => ({
          ...omit(tag, "documentId"),
          id: tag.documentId,
        }));
      },
    }),
    getTagsByCategory: build.query<ITag[], TTagCategory>({
      query: category => ({
        url: "",
        method: "POST",
        body: {
          query: READ_TAGS_BY_CATEGORY_QUERY,
          variables: {
            filters: { category: { eq: category } },
          },
        },
      }),
      transformResponse: (response: TReadTagsResponseDto): ITag[] => {
        const tags = response.data?.tags ?? [];
        return tags.map(tag => ({
          ...omit(tag, "documentId"),
          id: tag.documentId,
        }));
      },
      providesTags: (_result, _error, category) => [{ type: "Tag" as const, id: `CATEGORY_${category}` }],
    }),
  }),
});

export const { useGetTagsQuery, useGetTagsByCategoryQuery } = tagsApi;
