import { omit } from "lodash";

import { cleanUpObject } from "../utils";

import { api } from "./api";
import {
  READ_DIARIES_PREVIEW_QUERY,
  READ_DIARY_QUERY,
  CREATE_DIARY_MUTATION,
  UPDATE_DIARY_MUTATION,
  DELETE_DIARY_MUTATION,
} from "./graphqlQueries";

import type {
  IBrand,
  IBrandDto,
  ICreateDiaryDto,
  IDiary,
  IDiaryDto,
  IDiaryPreview,
  IDeleteDiarytDto,
  IGetDiariesPreviewsResponse,
  IReadDiaryRequestDto,
  IProduct,
  IProductDto,
  TPaginationParams,
  TCreateDiaryResponseDto,
  TGetDiariesPreviewsResponseDto,
  TReadDiaryResponseDto,
  TUpdateDiaryResponseDto,
  IUpdateDiaryRequestDto,
} from "@/interfaces";

const mapBrandDtoToBrand = (brandDto: IBrandDto): IBrand => ({
  ...omit(brandDto, "documentId"),
  id: brandDto.documentId,
});

const mapProductDtoToProduct = (productDto: IProductDto): IProduct => ({
  ...omit(productDto, ["documentId", "brand"]),
  id: productDto.documentId,
  brand: mapBrandDtoToBrand(productDto.brand),
});

const mapDiaryDtoToDiary = (diaryDto: IDiaryDto): IDiary => {
  return {
    ...omit(diaryDto, ["documentId", "bloomLamps", "vegetationLamps", "plants", "substrates"]),
    id: diaryDto.documentId,
    bloomLamps: diaryDto.bloomLamps?.map(mapProductDtoToProduct) ?? [],
    vegetationLamps: diaryDto.vegetationLamps?.map(mapProductDtoToProduct) ?? [],
    plants: diaryDto.plants?.map(mapProductDtoToProduct) ?? [],
    substrates: diaryDto.substrates?.map(mapProductDtoToProduct) ?? [],
  };
};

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
        startedAt,
        user,
        // posterId,
      }) => {
        const data = cleanUpObject({
          bloomLamps,
          vegetationLamps,
          description,
          title,
          plants,
          wateringType,
          roomType,
          startedAt,
        });

        if (startedAt) {
          data.startedAt = startedAt;
        }

        if (user) {
          data.user = user;
        }

        // Удаляем undefined значения, чтобы они не попадали в GraphQL запрос
        Object.keys(data).forEach(key => {
          if (data[key] === undefined) {
            delete data[key];
          }
        });

        return {
          url: "",
          method: "POST",
          body: {
            query: CREATE_DIARY_MUTATION,
            variables: {
              data,
            },
          },
        };
      },
      transformResponse: (response: TCreateDiaryResponseDto): IDiary =>
        mapDiaryDtoToDiary(response.data.createDiary),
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
        // posterId,
      }) => {
        const data: any = {
          bloomLamps,
          vegetationLamps,
          description,
          title,
          plants,
          wateringType,
          roomType,
        };

        if (startedAt) {
          data.startedAt = startedAt;
        }

        // Удаляем undefined значения, чтобы они не попадали в GraphQL запрос
        Object.keys(data).forEach(key => {
          if (data[key] === undefined) {
            delete data[key];
          }
        });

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
