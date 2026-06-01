import { useCallback } from "react";

import type { ETdsUnit } from "@/core/enums";
import { useRootMstStore } from "@/core/store-mst/provider";

/** Wrap consumer in `observer()` for reactive updates. */
export const useTdsUnit = () => {
  const preferences = useRootMstStore().preferences;

  const setTdsUnit = useCallback(
    (value: ETdsUnit) => {
      preferences.setTdsUnit(value);
    },
    [preferences],
  );

  return {
    tdsUnit: preferences.tdsUnit,
    setTdsUnit,
  };
};
