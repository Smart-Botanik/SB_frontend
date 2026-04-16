import { cleanUpObject } from "../utils";
import {
  mapPlantDtoToPlant,
  mapPlantFormToDto,
  mapPlantPreviewDtoToPlantPreview,
} from "../utils/plantMappingUtils";

import { api } from "./api";
import {
  CREATE_PLANT_MUTATION,
  DELETE_PLANT_MUTATION,
  READ_PLANT_QUERY,
  READ_DIARY_PLANTS_QUERY,
  READ_PLANTS_QUERY,
  UPDATE_PLANT_MUTATION,
} from "./queries/plants";

import type { TId } from "@/interfaces";
import type {
  ICreatePlantRequestDto,
  IDeletePlantRequestDto,
  IPlant,
  IPlantPreview,
  IReadPlantRequestDto,
  IUpdatePlantRequestDto,
  TCreatePlantResponseDto,
  TDeletePlantResponseDto,
  TReadPlantResponseDto,
  TReadPlantsResponseDto,
  TUpdatePlantResponseDto,
} from "@/interfaces";

type TNestPlantsListResponse = {
  data?: {
    plants?: Array<{
      id: string;
      name: string;
      diaryId?: string | null;
      current?: Record<string, unknown> | null;
      location?: { id: string; name: string } | null;
    }>;
  };
};

export const plantsApi = api.injectEndpoints({
  endpoints: build => ({
    readPlants: build.query<IPlantPreview[], void>({
      query: () => ({
        url: "",
        method: "POST",
        body: {
          query: READ_PLANTS_QUERY,
          variables: {},
        },
      }),
      transformResponse: (response: TNestPlantsListResponse): IPlantPreview[] =>
        (response.data?.plants ?? []).map(plant => ({
          id: plant.id,
          title: plant.name,
          diaryId: plant.diaryId ?? undefined,
          current: plant.current ?? undefined,
          current_location: plant.location
            ? {
                id: plant.location.id,
                name: plant.location.name,
                status: "active",
              }
            : undefined,
        })),
      providesTags: result =>
        result
          ? [
              { type: "Plant" as const, id: "LIST" },
              ...result.map(p => ({ type: "Plant" as const, id: p.id })),
            ]
          : [{ type: "Plant" as const, id: "LIST" }],
    }),
    readDiaryPlants: build.query<IPlantPreview[], { diaryId: string }>({
      query: ({ diaryId }) => ({
        url: "",
        method: "POST",
        body: {
          query: READ_DIARY_PLANTS_QUERY,
          variables: {
            diaryId,
          },
        },
      }),
      transformResponse: (response: TReadPlantsResponseDto): IPlantPreview[] =>
        (response.data?.plants ?? []).map(mapPlantPreviewDtoToPlantPreview),
      providesTags: result =>
        result
          ? [
              { type: "Plant" as const, id: "LIST" },
              ...result.map(p => ({ type: "Plant" as const, id: p.id })),
            ]
          : [{ type: "Plant" as const, id: "LIST" }],
    }),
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
                description: data.description,
                product: data.product || null,
                current_location: data.current_location || null,
                startedAt: data.startedAt,
                potType: data.potType,
                potSize: data.potSize,
                period: data.period,
                periodDays: data.periodDays,
                light_cycle: data.light_cycle,
              }),
            },
          },
        };
      },
      transformResponse: (response: TUpdatePlantResponseDto): IPlant =>
        mapPlantDtoToPlant(response.data.updatePlant),
      invalidatesTags: (_result, _error, { documentId }) => {
        return [
          { type: "Plant", id: "LIST" },
          { type: "Plant", id: documentId },
        ];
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
  useReadDiaryPlantsQuery,
  useReadPlantsQuery,
  useUpdatePlantMutation,
} = plantsApi;
