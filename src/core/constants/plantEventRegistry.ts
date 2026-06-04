import { PLANT_GROWTH_ACTION_PATH_STRINGS } from "@growing/contracts";

import type { EPlantEventType } from "@/interfaces";

export type PlantEventRegistryConfig = {
  profileKey: string;
  actionPath: string;
};

export const CLIMATE_OBSERVATION_PROFILE_KEY = "climate.observation.event.v1";
export const SIZE_OBSERVATION_PROFILE_KEY = "size.observation.event.v1";
export const HEALTH_TREATMENT_PROFILE_KEY = "health.treatment.event.v1";
export const PERIOD_CHANGE_PROFILE_KEY = "period.change.event.v1";

/** Registry profiles for Nest plant runtime events (v1). */
export const PLANT_EVENT_REGISTRY_BY_TYPE: Partial<
  Record<EPlantEventType, PlantEventRegistryConfig>
> = {
  watering: {
    profileKey: "watering.event.v1",
    actionPath: PLANT_GROWTH_ACTION_PATH_STRINGS.watering,
  },
  environment: {
    profileKey: CLIMATE_OBSERVATION_PROFILE_KEY,
    actionPath: "plant.environment.climate_observation",
  },
  measurement: {
    profileKey: SIZE_OBSERVATION_PROFILE_KEY,
    actionPath: "plant.environment.size_observation",
  },
  health: {
    profileKey: HEALTH_TREATMENT_PROFILE_KEY,
    actionPath: "plant.health.treatment",
  },
  phase_change: {
    profileKey: PERIOD_CHANGE_PROFILE_KEY,
    actionPath: PLANT_GROWTH_ACTION_PATH_STRINGS.period_change,
  },
  note: {
    profileKey: CLIMATE_OBSERVATION_PROFILE_KEY,
    actionPath: "plant.environment.climate_observation",
  },
  training: {
    profileKey: CLIMATE_OBSERVATION_PROFILE_KEY,
    actionPath: "plant.environment.climate_observation",
  },
};

export function plantEventRegistryConfig(
  eventType: EPlantEventType,
): PlantEventRegistryConfig | undefined {
  return PLANT_EVENT_REGISTRY_BY_TYPE[eventType];
}
