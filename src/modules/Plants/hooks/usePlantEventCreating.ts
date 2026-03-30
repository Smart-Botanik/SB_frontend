import { useCallback } from "react";

import type {
  EPlantEventType,
  IPlantEvent,
  IWateringComponent,
  IEnvironmentComponent,
  IMeasurementComponent,
  IHealthComponent,
} from "@/interfaces";

import { useCreatePlantEventMutation } from "@/core/api";


type CreateParamsBase = {
  plantId: string;
  eventDate: string;
  tagIds?: string[];
};

export type UsePlantEventCreatingResult<T extends EPlantEventType> = {
  createPlantEvent: (params: CreateParamsBase & { payload?: PayloadForType<T> }) => Promise<{ documentId: string }>;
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
 * Фабрика хуков для создания событий растения.
 * Каждая форма вызывает хук со своим eventType и получает типобезопасный createPlantEvent.
 */
export function usePlantEventCreating<T extends EPlantEventType>(
  eventType: T
): UsePlantEventCreatingResult<T> {
  const [createMutation, { isLoading }] = useCreatePlantEventMutation();

  const createPlantEvent = useCallback(
    async (params: CreateParamsBase & { payload?: PayloadForType<T> }) => {
      return createMutation({
        plantId: params.plantId,
        eventDate: params.eventDate,
        type: eventType,
        payload: params.payload,
        tagIds: params.tagIds,
      }).unwrap();
    },
    [eventType, createMutation]
  );

  return {
    createPlantEvent,
    isLoading,
  };
}
