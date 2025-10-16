import { api } from "./api";
import {
  READ_DIARIES_PREVIEW_QUERY,
  READ_DIARY_QUERY,
  CREATE_DIARY_MUTATION,
  UPDATE_DIARY_MUTATION,
  DELETE_DIARY_MUTATION,
} from "./graphqlQueries";

import type {
  ICreateDiaryDto,
  ICreateDiaryResponseDto,
  IDeleteDiarytDto,
  IDiary,
  IDiaryPreview,
  IGetDiariesPreviewsDtoResponse,
  IPagination,
  IReadDiaryDto,
  IUpdateDiaryDto,
} from "@/interfaces";

export const diariesApi = api.injectEndpoints({
  endpoints: build => ({
    getDiariesPreviews: build.query<IGetDiariesPreviewsDtoResponse, IPagination>({
      query: pageParam => ({
        url: "",
        method: "POST",
        body: {
          query: READ_DIARIES_PREVIEW_QUERY,
          variables: {
            pagination: pageParam,
          },
        },
      }),
    }),
    readDiary: build.query<IDiary, IReadDiaryDto>({
      query: ({ diaryId }) => ({
        url: "",
        method: "POST",
        body: {
          query: READ_DIARY_QUERY,
          variables: {
            documentId: diaryId,
          },
        },
      }),
    }),
    createDiary: build.mutation<ICreateDiaryResponseDto, ICreateDiaryDto>({
      query: ({
        bloomLamps,
        vegetationLamps,
        description,
        title,
        plants,
        wateringType,
        roomType,
        // posterId,
      }) => ({
        url: "",
        method: "POST",
        body: {
          query: CREATE_DIARY_MUTATION,
          variables: {
            data: {
              bloomLamps,
              vegetationLamps,
              description,
              title,
              plants,
              wateringType,
              roomType,
            },
          },
        },
      }),
    }),
    updateDiary: build.mutation<IDiary, IUpdateDiaryDto>({
      query: ({
        bloomLamps,
        vegetationLamps,
        description,
        title,
        plants,
        wateringType,
        roomType,
        // posterId,
      }) => ({
        url: "",
        method: "POST",
        body: {
          query: UPDATE_DIARY_MUTATION,
          variables: {
            bloomLamps,
            vegetationLamps,
            description,
            title,
            plants,
            wateringType,
            roomType,
            // posterId,
          },
        },
      }),
    }),
    deleteDiary: build.mutation<IDiary, IDeleteDiarytDto>({
      query: ({ diaryId }) => ({
        url: "",
        method: "POST",
        body: {
          query: DELETE_DIARY_MUTATION,
          variables: {
            documentId: diaryId,
          },
        },
      }),
    }),
  }),
});

// export const diariesApi = createApi({
//   reducerPath: "diariesApi",
//   baseQuery: fetchBaseQuery(),
//   tagTypes: ["Diaries", "Diary"],
//   endpoints: (build) => ({
//     getDiariesPreviews: build.query<IDiaryPreview[], string>({
//       queryFn: async (userId: string) => {
//         return diariesService
//           .getDiariesPreviews()
//           .then((data) => {
//             return { data };
//           })
//           .catch((error) => {
//             console.error(error);
//             console.log("thrown");
//             return { error };
//           });
//       },
//       providesTags: (result) =>
//         result
//           ? [
//               ...result.map(({ id }) => ({ type: "Diaries", id } as const)),
//               { type: "Diaries", id: "LIST" },
//             ]
//           : [{ type: "Diaries", id: "LIST" }],
//     }),
//     readDiary: build.query<IDiary, IReadDiaryDto>({
//       queryFn: async ({ diaryId }) => {
//         return diariesService
//           .readDiary(diaryId)
//           .then((data) => ({ data }))
//           .catch((error) => ({ error }));
//       },
//       providesTags: (result, error, { diaryId }) => [
//         { type: "Diary", id: diaryId },
//       ],
//     }),
//     createDiary: build.mutation<IDiary, ICreateDiaryDto>({
//       queryFn: (payload) => {
//         return diariesService
//           .createDiary(payload)
//           .then((data) => ({ data }))
//           .catch((error) => ({ error }));
//       },
//       invalidatesTags: () => ["Diaries"],
//     }),
//     updateDiary: build.mutation<IDiary, IUpdateDiaryDto>({
//       queryFn: ({ diary }) => {
//         return diariesService
//           .updateDiary(diary)
//           .then((data) => ({ data }))
//           .catch((error) => ({ error }));
//       },
//       invalidatesTags: (result) => [{ type: "Diaries", id: result?.id }],
//     }),
//     deleteDiary: build.mutation<IDeleteDiarytDto, IDeleteDiarytDto>({
//       queryFn: ({ diaryId }) => {
//         return diariesService
//           .deleteDiary(diaryId)
//           .then(() => ({
//             data: {
//               diaryId,
//             },
//           }))
//           .catch((error) => ({ error }));
//       },
//       invalidatesTags: (result, error, { diaryId }) => [
//         {
//           type: "Diaries",
//           id: diaryId,
//         },
//       ],
//     }),
//   }),
// });

export const {
  useGetDiariesPreviewsQuery,
  useReadDiaryQuery,
  useCreateDiaryMutation,
  useUpdateDiaryMutation,
  useDeleteDiaryMutation,
} = diariesApi;
