import { useCallback } from "react";

import type { EVolumeUnit } from "@/core/enums";
import { useRootMstStore } from "@/core/store-mst/provider";

/** Wrap consumer in `observer()` for reactive updates. */
export const useVolumeUnit = () => {
  const preferences = useRootMstStore().preferences;

  const setVolumeUnit = useCallback(
    (volume: EVolumeUnit) => {
      preferences.setVolumeUnit(volume);
    },
    [preferences],
  );

  return {
    volumeUnit: preferences.volumeUnit,
    setVolumeUnit,
  };
};
