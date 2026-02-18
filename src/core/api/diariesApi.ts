import { omit } from "../utils";
import { mapDiaryDtoToDiary, mapDiaryFormToDto } from "../utils/form/diaryFormUtils";
import { mapPlantPreviewDtoToPlantPreview, mapPlantDtoToPlant } from "../utils/plantMappingUtils";

import { api } from "./api";
import {
  READ_DIARIES_PREVIEW_QUERY,
  READ_DIARY_QUERY,
  CREATE_DIARY_MUTATION,
  UPDATE_DIARY_MUTATION,
  DELETE_DIARY_MUTATION,
} from "./queries/diaries";

import type { TDeleteDiaryResponseDto, TId } from "@/interfaces";
import type {
  ICreateDiaryRequestDto,
  IDiary,
  IDiaryPreview,
  IDeleteDiaryRequestDto,
  IGetDiariesPreviewsResponse,
  IReadDiaryRequestDto,
  TPaginationParams,
  TCreateDiaryResponseDto,
  TGetDiariesPreviewsResponseDto,
  TReadDiaryResponseDto,
  TUpdateDiaryResponseDto,
  IUpdateDiaryRequestDto,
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
            pagination: {
              ...pagination,
              page: pagination.page ?? 1,
            },
            sort: ["createdAt:desc"],
          },
        },
      }),
      transformResponse: (
        response: TGetDiariesPreviewsResponseDto
      ): IGetDiariesPreviewsResponse => {
        const pagination = response.data.diaries_connection.pageInfo;
        const diaries: IDiaryPreview[] = response.data.diaries_connection.nodes.map(diary => ({
          ...omit(diary, ["documentId", "plants"]),
          id: diary.documentId,
          plants: diary.plants?.map(mapPlantPreviewDtoToPlantPreview) ?? [],
        }));

        return {
          diaries,
          pagination,
        };
      },
      providesTags: result =>
        result
          ? [
              { type: "DiaryPreview" as const, id: "LIST" },
              ...result.diaries.map(diary => ({ type: "DiaryPreview" as const, id: diary.id })),
            ]
          : [{ type: "DiaryPreview" as const, id: "LIST" }],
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
      transformResponse: (response: TReadDiaryResponseDto): IDiary =>
        mapDiaryDtoToDiary(response.data.diary),
      providesTags: (result, _error, { diaryId }) => {
        if (!result) {
          return [{ type: "Plant", id: "LIST" }];
        }

        const plantTags =
          result.plants?.map(plant => ({ type: "Plant" as const, id: plant.id })) ?? [];

        return [
          { type: "Diary", id: result.id },
          { type: "Plant", id: `LIST_${diaryId}` },
          ...plantTags,
        ];
      },
    }),
    createDiary: build.mutation<TId, ICreateDiaryRequestDto>({
      query: ({ diaryForm }) => {
        return {
          url: "",
          method: "POST",
          body: {
            query: CREATE_DIARY_MUTATION,
            variables: {
              data: mapDiaryFormToDto(diaryForm),
            },
          },
        };
      },
      transformResponse: (response: TCreateDiaryResponseDto): TId => ({
        id: response.data.createDiary.documentId,
      }),
      invalidatesTags: [{ type: "DiaryPreview" as const, id: "LIST" }],
    }),
    updateDiary: build.mutation<IDiary, IUpdateDiaryRequestDto>({
      query: ({
        documentId,
        bloomLamps,
        vegetationLamps,
        description,
        title,
        plants,
        wateringType,
        roomType,
      }) => {
        const data = {
          bloomLamps,
          vegetationLamps,
          description,
          title,
          plants,
          wateringType,
          roomType,
        };

        return {
          url: "",
          method: "POST",
          body: {
            query: UPDATE_DIARY_MUTATION,
            variables: {
              documentId,
              data,
            },
          },
        };
      },
      transformResponse: (response: TUpdateDiaryResponseDto): IDiary =>
        mapDiaryDtoToDiary(response.data.updateDiary),
      invalidatesTags: (_result, _error, { documentId }) => [
        { type: "Diary", id: documentId },
        { type: "DiaryPreview" as const, id: "LIST" },
        { type: "Plant", id: `LIST_${documentId}` },
      ],
    }),
    deleteDiary: build.mutation<TDeleteDiaryResponseDto, IDeleteDiaryRequestDto>({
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
      invalidatesTags: [{ type: "DiaryPreview" as const, id: "LIST" }],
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
