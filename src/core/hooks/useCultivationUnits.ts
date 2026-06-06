import { useEffect } from "react";

import type { ICultivationUnit } from "@/interfaces";

import { useRootMstStore } from "@/core/store-mst/provider";
import { mapMstCultivationUnitToICultivationUnit } from "@/core/utils/cultivationUnitMappingUtils";

export const useCultivationUnits = () => {
  const store = useRootMstStore();
  const ui = store.cultivationUnitsListUi;

  useEffect(() => {
    void store.fetchCultivationUnits();
  }, [store]);

  const cultivationUnits: ICultivationUnit[] = store.cultivationUnitsForList.map(
    mapMstCultivationUnitToICultivationUnit,
  );

  return {
    cultivationUnits,
    isLoaded: ui.isLoaded,
    isLoading: ui.isLoading,
    error: ui.error,
    refetch: () => store.fetchCultivationUnits(),
  };
};
