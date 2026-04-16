import { api } from "./api";
import { CREATE_PLANT_EVENT_MUTATION } from "./queries/nestMutations";

import type { Plant } from "@growing/contracts";


type CreatePlantEventResponse = { data?: { createPlantEvent?: Plant } };

export type TCreateNestPlantEventArgs = {
  plantId: string;
  actionPath: string;
  payloadJson: string;
};

const nestPlantEventsApi = api.injectEndpoints({
  endpoints: build => ({
    createNestPlantEvent: build.mutation<Plant, TCreateNestPlantEventArgs>({
      query: ({ plantId, actionPath, payloadJson }) => ({
        url: "",
        method: "POST",
        body: {
          query: CREATE_PLANT_EVENT_MUTATION,
          variables: { plantId, actionPath, payloadJson },
        },
      }),
      transformResponse: (response: CreatePlantEventResponse): Plant => {
        const plant = response.data?.createPlantEvent;
        if (!plant) {
          throw new Error("createPlantEvent: пустой ответ");
        }
        return plant;
      },
      invalidatesTags: (_result, _error, { plantId }) => [
        { type: "NestEvent" as const, id: `Plant_${plantId}` },
        { type: "Plant" as const, id: plantId },
      ],
    }),
  }),
});

export const { useCreateNestPlantEventMutation } = nestPlantEventsApi;
