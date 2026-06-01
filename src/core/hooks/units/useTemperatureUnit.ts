import { useCallback } from "react";

import type { ETemperatureUnit } from "@/core/enums";
import { useRootMstStore } from "@/core/store-mst/provider";

/** Wrap consumer in `observer()` for reactive updates. */
export const useTemperatureUnit = () => {
  const preferences = useRootMstStore().preferences;

  const setTemperatureUnit = useCallback(
    (value: ETemperatureUnit) => {
      preferences.setTemperatureUnit(value);
    },
    [preferences],
  );

  return {
    temperatureUnit: preferences.temperatureUnit,
    setTemperatureUnit,
  };
};
