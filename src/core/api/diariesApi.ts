import { omit } from "../utils";
import {
  mapDiaryDtoToDiary,
  mapDiaryFormToDto,
  mapProductDtoToProduct,
} from "../utils/form/diaryFormUtils";

import { api } from "./api";
import {
  READ_DIARIES_PREVIEW_QUERY,
  READ_DIARY_QUERY,
  CREATE_DIARY_MUTATION,
  UPDATE_DIARY_MUTATION,
  DELETE_DIARY_MUTATION,
} from "./graphqlQueries";

import type { TId } from "@/interfaces";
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
              pageSize: 2,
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
          ...omit(diary, "documentId"),
          id: diary.documentId,
          plants: diary.plants?.map(mapProductDtoToProduct) ?? [],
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
      transformResponse: (response: TReadDiaryResponseDto): IDiary =>
        mapDiaryDtoToDiary(response.data.diary),
      providesTags: result => (result ? [{ type: "Diary", id: result.id }] : []),
    }),
    createDiary: build.mutation<TId, ICreateDiaryRequestDto>({
      query: ({ diaryForm, userId }) => {
        return {
          url: "",
          method: "POST",
          body: {
            query: CREATE_DIARY_MUTATION,
            variables: {
              data: mapDiaryFormToDto(diaryForm, userId),
            },
          },
        };
      },
      transformResponse: (response: TCreateDiaryResponseDto): TId => ({
        id: response.data.createDiary.documentId,
      }),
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
        startedAt,
      }) => {
        const data = {
          bloomLamps,
          vegetationLamps,
          description,
          title,
          plants,
          wateringType,
          roomType,
          startedAt,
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
      invalidatesTags: (_result, _error, { documentId }) => [{ type: "Diary", id: documentId }],
    }),
    deleteDiary: build.mutation<IDiary, IDeleteDiaryRequestDto>({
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
