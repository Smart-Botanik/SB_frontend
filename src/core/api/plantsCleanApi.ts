import { api } from "./api";
import { CLEAN_CREATE_PLANT_MUTATION, CLEAN_PLANTS_QUERY } from "./queries/plantClean";

import type { CreatePlantInput, Plant } from "@growing/contracts";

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
      invalidatesTags: [{ type: "Plant" as const, id: "LIST" }],
    }),
  }),
});

export const { useCleanPlantsQuery, useCleanCreatePlantMutation } = plantsCleanApi;
