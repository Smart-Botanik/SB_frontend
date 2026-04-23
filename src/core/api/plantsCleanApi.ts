import { api } from "./api";
import {
  CLEAN_CREATE_PLANT_GROUP_MUTATION,
  CLEAN_CREATE_PLANT_MUTATION,
  CLEAN_CREATE_PLANTS_MUTATION,
  CLEAN_DELETE_PLANT_MUTATION,
  CLEAN_PLANT_GROUPS_QUERY,
  CLEAN_PLANTS_QUERY,
  CLEAN_UPDATE_PLANT_GROUP_MUTATION,
  CLEAN_UPDATE_PLANT_MUTATION,
} from "./queries/plantClean";

import type {
  CreatePlantGroupInput,
  CreatePlantInput,
  CreatePlantsInput,
  Plant,
  PlantGroup,
  UpdatePlantGroupInput,
  UpdatePlantInput,
} from "@growing/contracts";

type CleanGraphqlResponse<TData> = {
  data: TData;
};

export const plantsCleanApi = api.injectEndpoints({
  endpoints: build => ({
    cleanPlants: build.query<Plant[], { limit?: number; offset?: number } | void>({
      query: args => ({
        url: "",
        method: "POST",
        body: {
          query: CLEAN_PLANTS_QUERY,
          variables: args ?? {},
        },
      }),
      transformResponse: (response: CleanGraphqlResponse<{ plants: Plant[] }>): Plant[] =>
        response.data.plants,
      providesTags: result =>
        result
          ? [
              { type: "Plant" as const, id: "LIST" },
              ...result.map(p => ({ type: "Plant" as const, id: p.id })),
            ]
          : [{ type: "Plant" as const, id: "LIST" }],
    }),

    cleanPlantGroups: build.query<PlantGroup[], { limit?: number; offset?: number } | void>({
      query: args => ({
        url: "",
        method: "POST",
        body: {
          query: CLEAN_PLANT_GROUPS_QUERY,
          variables: args ?? {},
        },
      }),
      transformResponse: (response: CleanGraphqlResponse<{ plantGroups: PlantGroup[] }>): PlantGroup[] =>
        response.data.plantGroups,
      providesTags: result =>
        result
          ? [
              { type: "PlantGroup" as const, id: "LIST" },
              ...result.map(g => ({ type: "PlantGroup" as const, id: g.id })),
            ]
          : [{ type: "PlantGroup" as const, id: "LIST" }],
    }),

    cleanCreatePlant: build.mutation<Plant, { input: CreatePlantInput }>({
      query: ({ input }) => ({
        url: "",
        method: "POST",
        body: {
          query: CLEAN_CREATE_PLANT_MUTATION,
          variables: { input },
        },
      }),
      transformResponse: (response: CleanGraphqlResponse<{ createPlant: Plant }>): Plant =>
        response.data.createPlant,
      invalidatesTags: [
        { type: "Plant" as const, id: "LIST" },
        { type: "PlantGroup" as const, id: "LIST" },
      ],
    }),

    cleanCreatePlants: build.mutation<Plant[], { input: CreatePlantsInput }>({
      query: ({ input }) => ({
        url: "",
        method: "POST",
        body: {
          query: CLEAN_CREATE_PLANTS_MUTATION,
          variables: { input },
        },
      }),
      transformResponse: (response: CleanGraphqlResponse<{ createPlants: Plant[] }>): Plant[] =>
        response.data.createPlants,
      invalidatesTags: [
        { type: "Plant" as const, id: "LIST" },
        { type: "PlantGroup" as const, id: "LIST" },
      ],
    }),

    cleanCreatePlantGroup: build.mutation<PlantGroup, { input: CreatePlantGroupInput }>({
      query: ({ input }) => ({
        url: "",
        method: "POST",
        body: {
          query: CLEAN_CREATE_PLANT_GROUP_MUTATION,
          variables: { input },
        },
      }),
      transformResponse: (response: CleanGraphqlResponse<{ createPlantGroup: PlantGroup }>): PlantGroup =>
        response.data.createPlantGroup,
      invalidatesTags: [{ type: "PlantGroup" as const, id: "LIST" }],
    }),

    cleanUpdatePlantGroup: build.mutation<PlantGroup, { id: string; input: UpdatePlantGroupInput }>({
      query: ({ id, input }) => ({
        url: "",
        method: "POST",
        body: {
          query: CLEAN_UPDATE_PLANT_GROUP_MUTATION,
          variables: { id, input },
        },
      }),
      transformResponse: (response: CleanGraphqlResponse<{ updatePlantGroup: PlantGroup }>): PlantGroup =>
        response.data.updatePlantGroup,
      invalidatesTags: (_result, _err, { id }) => [
        { type: "PlantGroup" as const, id: "LIST" },
        { type: "PlantGroup" as const, id },
      ],
    }),

    cleanUpdatePlant: build.mutation<Plant, { id: string; input: UpdatePlantInput }>({
      query: ({ id, input }) => ({
        url: "",
        method: "POST",
        body: {
          query: CLEAN_UPDATE_PLANT_MUTATION,
          variables: { id, input },
        },
      }),
      transformResponse: (response: CleanGraphqlResponse<{ updatePlant: Plant }>): Plant =>
        response.data.updatePlant,
      invalidatesTags: (_result, _err, { id }) => [
        { type: "Plant" as const, id: "LIST" },
        { type: "Plant" as const, id },
        { type: "PlantGroup" as const, id: "LIST" },
      ],
    }),

    cleanDeletePlant: build.mutation<boolean, { id: string }>({
      query: ({ id }) => ({
        url: "",
        method: "POST",
        body: {
          query: CLEAN_DELETE_PLANT_MUTATION,
          variables: { id },
        },
      }),
      transformResponse: (response: CleanGraphqlResponse<{ deletePlant: boolean }>): boolean =>
        response.data.deletePlant,
      invalidatesTags: (_result, _err, { id }) => [
        { type: "Plant" as const, id: "LIST" },
        { type: "Plant" as const, id },
        { type: "PlantGroup" as const, id: "LIST" },
      ],
    }),
  }),
});

export const {
  useCleanPlantsQuery,
  useCleanPlantGroupsQuery,
  useCleanCreatePlantMutation,
  useCleanCreatePlantsMutation,
  useCleanCreatePlantGroupMutation,
  useCleanUpdatePlantGroupMutation,
  useCleanUpdatePlantMutation,
  useCleanDeletePlantMutation,
} = plantsCleanApi;
