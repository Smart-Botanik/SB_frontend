import { omit } from "lodash";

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
  TCreateDiaryResponseDto,
  IDeleteDiarytDto,
  IDiary,
  IReadDiaryRequestDto,
  TGetDiariesPreviewsResponseDto,
  TReadDiaryResponseDto,
  IUpdateDiaryRequestDto,
  TUpdateDiaryResponseDto,
  TPaginationParams,
  IGetDiariesPreviewsResponse,
  IDiaryPreview,
} from "@/interfaces";

export const diariesApi = api.injectEndpoints({
  endpoints: build => ({
    getDiariesPreviews: build.query<IGetDiariesPreviewsResponse, TPaginationParams>({
      query: pagination => ({
        url: "",
        method: "POST",
        body: {
          query: READ_DIARIES_PREVIEW_QUERY,
          variables: {
            pagination,
            sort: ["createdAt:desc"],
          },
        },
      }),
      transformResponse: (
        response: TGetDiariesPreviewsResponseDto
      ): IGetDiariesPreviewsResponse => {
        const pagination = response.data.diaries_connection.pageInfo;
        const diaries: IDiaryPreview[] = response.data.diaries_connection.nodes.map(diary => ({
          ...omit(diary, "documentId"),
          id: diary.documentId,
          plants:
            diary.plants?.map(plant => ({
              ...plant,
              id: plant.documentId,
            })) ?? [],
        }));

        return {
          diaries,
          pagination,
        };
      },
    }),
    readDiary: build.query<IDiary, IReadDiaryRequestDto>({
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
      transformResponse: (response: TReadDiaryResponseDto): IDiary => {
        return {
          ...omit(response.data.diary, "documentId"),
          id: response.data.diary.documentId,
        };
      },
    }),
    createDiary: build.mutation<IDiary, ICreateDiaryDto>({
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
      transformResponse: (response: TCreateDiaryResponseDto): IDiary => {
        return {
          ...omit(response.data.createDiary, "documentId"),
          id: response.data.createDiary.documentId,
        };
      },
    }),
    updateDiary: build.mutation<IDiary, IUpdateDiaryRequestDto>({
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
      transformResponse: (response: TUpdateDiaryResponseDto): IDiary => {
        return {
          ...omit(response.data.updateDiary, "documentId"),
          id: response.data.updateDiary.documentId,
        };
      },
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
export const {
  useGetDiariesPreviewsQuery,
  useReadDiaryQuery,
  useCreateDiaryMutation,
  useUpdateDiaryMutation,
  useDeleteDiaryMutation,
} = diariesApi;
