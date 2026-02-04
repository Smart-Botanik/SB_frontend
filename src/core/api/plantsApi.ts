import { cleanUpObject, omit } from "../utils";

import { api } from "./api";
import {
  CREATE_PLANT_MUTATION,
  DELETE_PLANT_MUTATION,
  READ_PLANT_QUERY,
  UPDATE_PLANT_MUTATION,
} from "./graphqlQueries";

import type { TId } from "@/interfaces";
import type {
  ICreatePlantRequestDto,
  IDeletePlantRequestDto,
  IPlant,
  IReadPlantRequestDto,
  IUpdatePlantRequestDto,
  TCreatePlantResponseDto,
  TDeletePlantResponseDto,
  TReadPlantResponseDto,
  TUpdatePlantResponseDto,
} from "@/interfaces";
import { mapPlantDtoToPlant, mapPlantFormToDto } from "../utils/plantMappingUtils";

export const plantsApi = api.injectEndpoints({
  endpoints: build => ({
    readPlant: build.query<IPlant, IReadPlantRequestDto>({
      query: ({ plantId }) => ({
        url: "",
        method: "POST",
        body: {
          query: READ_PLANT_QUERY,
          variables: {
            documentId: plantId,
          },
        },
      }),
      transformResponse: (response: TReadPlantResponseDto): IPlant =>
        mapPlantDtoToPlant(response.data.plant),
      providesTags: result => (result ? [{ type: "Plant", id: result.id }] : []),
    }),
    createPlant: build.mutation<TId, ICreatePlantRequestDto>({
      query: ({ plantForm, diaryId }) => {
        return {
          url: "",
          method: "POST",
          body: {
            query: CREATE_PLANT_MUTATION,
            variables: {
              data: mapPlantFormToDto(plantForm, diaryId),
            },
          },
        };
      },
      transformResponse: (response: TCreatePlantResponseDto): TId => ({
        id: response.data.createPlant.documentId,
      }),
      invalidatesTags: (_result, _error, { diaryId }) => {
        return [
          { type: "Plant", id: "LIST" },
          { type: "Diary", id: diaryId },
        ];
      },
    }),
    updatePlant: build.mutation<IPlant, IUpdatePlantRequestDto>({
      query: ({ documentId, ...data }) => {
        return {
          url: "",
          method: "POST",
          body: {
            query: UPDATE_PLANT_MUTATION,
            variables: {
              documentId,
              data: cleanUpObject({
                title: data.title,
                product: data.product || null,
                startedAt: data.startedAt,
                potType: data.potType,
                potSize: data.potSize,
                period: data.period,
                periodDays: data.periodDays,
              }),
            },
          },
        };
      },
      transformResponse: (response: TUpdatePlantResponseDto): IPlant =>
        mapPlantDtoToPlant(response.data.updatePlant),
      invalidatesTags: (_result, _error, { documentId }) => {
        const tags: Array<{ type: "Plant" | "Diary"; id: string }> = [
          { type: "Plant", id: documentId },
        ];

        return tags;
      },
    }),
    deletePlant: build.mutation<TId, IDeletePlantRequestDto>({
      query: ({ plantId }) => ({
        url: "",
        method: "POST",
        body: {
          query: DELETE_PLANT_MUTATION,
          variables: {
            documentId: plantId,
          },
        },
      }),
      transformResponse: (response: TDeletePlantResponseDto): TId => ({
        id: response.data.deletePlant.documentId,
      }),
      invalidatesTags: (_result, _error, { diaryId }) => {
        return [{ type: "Diary", id: diaryId }];
      },
    }),
  }),
});

export const {
  useCreatePlantMutation,
  useDeletePlantMutation,
  useReadPlantQuery,
  useUpdatePlantMutation,
} = plantsApi;
