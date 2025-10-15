import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

import type { IProductPreview } from "@/interfaces";

import { plantsService } from "@/services";


export const plantsApi = createApi({
  reducerPath: "plantsApi",
  baseQuery: fetchBaseQuery(),
  tagTypes: ["Plant"],
  endpoints: (build) => ({
    getPlantPreview: build.query<IProductPreview, string>({
      queryFn: (plantId) => {
        return plantsService
          .getPlantPreview(plantId)
          .then((data) => ({ data }))
          .catch((error) => ({ error }));
      },
      providesTags: (result, error, plantId) => [
        { type: "Plant", id: plantId },
      ],
    }),
  }),
});

export const { useGetPlantPreviewQuery } = plantsApi;
