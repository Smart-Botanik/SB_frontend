import { useCallback } from "react";

import type {
  EPlantEventType,
  IPlantEvent,
  IWateringComponent,
  IEnvironmentComponent,
  IMeasurementComponent,
  IHealthComponent,
} from "@/interfaces";

import { useCreatePlantNestEventFromLegacyForm } from "@/core/hooks/useCreatePlantNestEventFromLegacyForm";

type CreateParamsBase = {
  plantId: string;
  eventDate: string;
  tagIds?: string[];
};

export type UsePlantEventCreatingResult<T extends EPlantEventType> = {
  createPlantEvent: (
    params: CreateParamsBase & { payload?: PayloadForType<T> },
  ) => Promise<{ documentId: string }>;
  isLoading: boolean;
};

type PayloadForType<T extends EPlantEventType> = T extends "watering"
  ? IWateringComponent
  : T extends "environment"
    ? IEnvironmentComponent
    : T extends "measurement"
      ? IMeasurementComponent
      : T extends "health"
        ? IHealthComponent
        : IPlantEvent["payload"];

/**
 * Typed plant event forms → Nest `createPlantEvent` (actionPath + payload JSON).
 */
export function usePlantEventCreating<T extends EPlantEventType>(
  eventType: T,
): UsePlantEventCreatingResult<T> {
  const { createPlantNestEventFromLegacyForm, isCreating } =
    useCreatePlantNestEventFromLegacyForm();

  const createPlantEvent = useCallback(
    async (params: CreateParamsBase & { payload?: PayloadForType<T> }) => {
      return createPlantNestEventFromLegacyForm({
        plantId: params.plantId,
        eventDate: params.eventDate,
        type: eventType,
        payload: params.payload,
        tagIds: params.tagIds,
      });
    },
    [eventType, createPlantNestEventFromLegacyForm],
  );

  return {
    createPlantEvent,
    isLoading: isCreating,
  };
}
