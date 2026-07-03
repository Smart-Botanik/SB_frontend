/** Registry profile keys → Nest action paths for grow quick actions. */
export const GROW_OBSERVATION_PROFILE_KEY = "climate.observation.event.v1" as const;

export const GROW_REGISTRY_PROFILE_ACTION_PATHS: Record<string, string> = {
  "climate.observation.event.v1": "plant.environment.climate_observation",
  "size.observation.event.v1": "plant.environment.size_observation",
  "health.treatment.event.v1": "plant.health.treatment",
  "watering.event.v1": "plant.growth.watering",
};

export function resolveGrowRegistryActionPath(profileKey: string): string | undefined {
  return GROW_REGISTRY_PROFILE_ACTION_PATHS[profileKey];
}
