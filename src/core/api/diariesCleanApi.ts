import { api } from "./api";
import {
  CLEAN_CREATE_DIARY_MUTATION,
  CLEAN_DELETE_DIARY_MUTATION,
  CLEAN_DIARIES_QUERY,
  CLEAN_DIARY_QUERY,
  CLEAN_UPDATE_DIARY_MUTATION,
} from "./queries/diaryClean";

import type { CreateDiaryInput, Diary, UpdateDiaryInput } from "@growing/contracts";

type CleanGraphqlResponse<TData> = {
  data: TData;
};

export const diariesCleanApi = api.injectEndpoints({
  endpoints: build => ({
    cleanDiaries: build.query<Diary[], { limit?: number; offset?: number } | void>({
      query: args => ({
        url: "",
        method: "POST",
        body: {
          query: CLEAN_DIARIES_QUERY,
          variables: args ?? {},
        },
      }),
      transformResponse: (response: CleanGraphqlResponse<{ diaries: Diary[] }>): Diary[] =>
        response.data.diaries,
      providesTags: result =>
        result
          ? [
              { type: "Diary" as const, id: "LIST" },
              ...result.map(d => ({ type: "Diary" as const, id: d.id })),
            ]
          : [{ type: "Diary" as const, id: "LIST" }],
    }),

    cleanDiary: build.query<Diary, { id: string }>({
      query: ({ id }) => ({
        url: "",
        method: "POST",
        body: {
          query: CLEAN_DIARY_QUERY,
          variables: { id },
        },
      }),
      transformResponse: (response: CleanGraphqlResponse<{ diary: Diary }>): Diary => response.data.diary,
      providesTags: (_result, _error, { id }) => [{ type: "Diary" as const, id }],
    }),

    cleanCreateDiary: build.mutation<{ id: string }, { input: CreateDiaryInput }>({
      query: ({ input }) => ({
        url: "",
        method: "POST",
        body: {
          query: CLEAN_CREATE_DIARY_MUTATION,
          variables: { input },
        },
      }),
      transformResponse: (response: CleanGraphqlResponse<{ createDiary: { id: string } }>) => ({
        id: response.data.createDiary.id,
      }),
      invalidatesTags: [{ type: "Diary" as const, id: "LIST" }],
    }),

    cleanUpdateDiary: build.mutation<{ id: string }, { id: string; input: UpdateDiaryInput }>({
      query: ({ id, input }) => ({
        url: "",
        method: "POST",
        body: {
          query: CLEAN_UPDATE_DIARY_MUTATION,
          variables: { id, input },
        },
      }),
      transformResponse: (response: CleanGraphqlResponse<{ updateDiary: { id: string } }>) => ({
        id: response.data.updateDiary.id,
      }),
      invalidatesTags: (_result, _error, { id }) => [
        { type: "Diary" as const, id },
        { type: "Diary" as const, id: "LIST" },
      ],
    }),

    cleanDeleteDiary: build.mutation<boolean, { id: string }>({
      query: ({ id }) => ({
        url: "",
        method: "POST",
        body: {
          query: CLEAN_DELETE_DIARY_MUTATION,
          variables: { id },
        },
      }),
      transformResponse: (response: CleanGraphqlResponse<{ deleteDiary: boolean }>) =>
        response.data.deleteDiary,
      invalidatesTags: (_result, _error, { id }) => [
        { type: "Diary" as const, id },
        { type: "Diary" as const, id: "LIST" },
      ],
    }),
  }),
});

export const {
  useCleanDiariesQuery,
  useCleanDiaryQuery,
  useCleanCreateDiaryMutation,
  useCleanUpdateDiaryMutation,
  useCleanDeleteDiaryMutation,
} = diariesCleanApi;
