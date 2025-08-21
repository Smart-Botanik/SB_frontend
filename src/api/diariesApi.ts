import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

import { diariesService } from "@/services";

import type {
  ICreateDiaryDto,
  IDeleteDiarytDto,
  IDiary,
  IDiaryPreview,
  IReadDiaryDto,
  IUpdateDiaryDto,
} from "@/interfaces";

export const diariesApi = createApi({
  reducerPath: "diariesApi",
  baseQuery: fetchBaseQuery(),
  tagTypes: ["Diaries", "Diary"],
  endpoints: (build) => ({
    getDiariesPreviews: build.query<IDiaryPreview[], string>({
      queryFn: async (userId: string) => {
        return diariesService
          .getDiariesPreviews()
          .then((data) => {
            return { data };
          })
          .catch((error) => {
            console.error(error);
            console.log("thrown");
            return { error };
          });
      },
      providesTags: (result) =>
        result
          ? [
              ...result.map(({ id }) => ({ type: "Diaries", id } as const)),
              { type: "Diaries", id: "LIST" },
            ]
          : [{ type: "Diaries", id: "LIST" }],
    }),
    readDiary: build.query<IDiary, IReadDiaryDto>({
      queryFn: async ({ diaryId }) => {
        return diariesService
          .readDiary(diaryId)
          .then((data) => ({ data }))
          .catch((error) => ({ error }));
      },
      providesTags: (result, error, { diaryId }) => [
        { type: "Diary", id: diaryId },
      ],
    }),
    createDiary: build.mutation<IDiary, ICreateDiaryDto>({
      queryFn: (payload) => {
        return diariesService
          .createDiary(payload)
          .then((data) => ({ data }))
          .catch((error) => ({ error }));
      },
      invalidatesTags: () => ["Diaries"],
    }),
    updateDiary: build.mutation<IDiary, IUpdateDiaryDto>({
      queryFn: ({ diary }) => {
        return diariesService
          .updateDiary(diary)
          .then((data) => ({ data }))
          .catch((error) => ({ error }));
      },
      invalidatesTags: (result) => [{ type: "Diaries", id: result?.id }],
    }),
    deleteDiary: build.mutation<IDeleteDiarytDto, IDeleteDiarytDto>({
      queryFn: ({ diaryId }) => {
        return diariesService
          .deleteDiary(diaryId)
          .then(() => ({
            data: {
              diaryId,
            },
          }))
          .catch((error) => ({ error }));
      },
      invalidatesTags: (result, error, { diaryId }) => [
        {
          type: "Diaries",
          id: diaryId,
        },
      ],
    }),
  }),
});

export const {
  useGetDiariesPreviewsQuery,
  useReadDiaryQuery,
  useCreateDiaryMutation,
  useDeleteDiaryMutation,
} = diariesApi;
