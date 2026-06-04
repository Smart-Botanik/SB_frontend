import { useCallback } from "react";

import type { ELengthUnit } from "@/core/enums";
import { useRootMstStore } from "@/core/store-mst/provider";

/** Wrap consumer in `observer()` for reactive updates. */
export const useLengthUnit = () => {
  const preferences = useRootMstStore().preferences;

  const setLengthUnit = useCallback(
    (value: ELengthUnit) => {
      preferences.setLengthUnit(value);
    },
    [preferences],
  );

  return {
    lengthUnit: preferences.lengthUnit,
    setLengthUnit,
  };
};
