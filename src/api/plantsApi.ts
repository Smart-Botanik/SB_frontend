import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

import { plantsService } from "@/services";

import type {
  ICreatePlantForm,
  IDeletePlantDto,
  IPlant,
  IReadPlantDto,
  IUpdatePlantDto,
} from "@/interfaces";

export const plantsApi = createApi({
  reducerPath: "plantsApi",
  baseQuery: fetchBaseQuery(),
  tagTypes: ["Plants", "Plant"],
  endpoints: (build) => ({
    readPlants: build.query<IPlant[], string>({
      queryFn: async (userId: string) => {
        console.log("readPlants");
        return plantsService
          .readPlants()
          .then((data) => {
            console.log("data", data);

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
              ...result.map(({ id }) => ({ type: "Plants", id } as const)),
              { type: "Plants", id: "LIST" },
            ]
          : [{ type: "Plants", id: "LIST" }],
    }),
    readPlant: build.query<IPlant, IReadPlantDto>({
      queryFn: async ({ plantId }) => {
        return plantsService
          .readPlant(plantId)
          .then((data) => ({ data }))
          .catch((error) => ({ error }));
      },
      providesTags: (result, error, { plantId }) => [
        { type: "Plant", id: plantId },
      ],
    }),
    createPlant: build.mutation<IPlant, ICreatePlantForm>({
      queryFn: (payload) => {
        return plantsService
          .createPlant(payload)
          .then((data) => ({ data }))
          .catch((error) => ({ error }));
      },
      invalidatesTags: () => ["Plants"],
    }),
    updatePlant: build.mutation<IPlant, IUpdatePlantDto>({
      queryFn: ({ plant }) => {
        return plantsService
          .updatePlant(plant)
          .then((data) => ({ data }))
          .catch((error) => ({ error }));
      },
      invalidatesTags: (result) => [{ type: "Plants", id: result?.id }],
    }),
    deletePlant: build.mutation<IDeletePlantDto, IDeletePlantDto>({
      queryFn: ({ plantId }) => {
        return plantsService
          .deletePlant(plantId)
          .then(() => ({
            data: {
              plantId,
            },
          }))
          .catch((error) => ({ error }));
      },
      invalidatesTags: (result, error, { plantId }) => [
        {
          type: "Plants",
          id: plantId,
        },
      ],
    }),
  }),
});

export const {
  useReadPlantsQuery,
  useReadPlantQuery,
  useCreatePlantMutation,
  useDeletePlantMutation,
} = plantsApi;
