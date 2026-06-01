import { useCallback } from "react";

import type { EVolumeUnit } from "@/core/enums";
import { useRootMstStore } from "@/core/store-mst/provider";

/** Wrap consumer in `observer()` for reactive updates. */
export const useNutritionVolumeUnit = () => {
  const preferences = useRootMstStore().preferences;

  const setNutritionVolumeUnit = useCallback(
    (value: EVolumeUnit) => {
      preferences.setNutritionVolumeUnit(value);
    },
    [preferences],
  );

  return {
    nutritionVolumeUnit: preferences.nutrientVolumeUnit,
    setNutritionVolumeUnit,
  };
};
