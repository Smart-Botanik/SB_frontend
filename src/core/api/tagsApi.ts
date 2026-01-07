import { READ_TAGS_QUERY } from "./graphqlQueries";
import { omit } from "../utils";

import type { ITag, TReadTagsResponseDto } from "@/interfaces";

import { api } from "@/core/api";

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
  }),
});

export const { useGetTagsQuery } = tagsApi;
