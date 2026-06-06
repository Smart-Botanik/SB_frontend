import { useEffect } from "react";

import type { ICultivationUnitDetail } from "@/interfaces";

import { useRootMstStore } from "@/core/store-mst/provider";
import { mapMstCultivationUnitToDetail } from "@/core/utils/cultivationUnitMappingUtils";

export const useCultivationUnit = (cultivationUnitId?: string) => {
  const store = useRootMstStore();
  const ui = store.cultivationUnitDetailUi;

  useEffect(() => {
    if (cultivationUnitId) {
      void store.fetchCultivationUnit(cultivationUnitId);
    }
  }, [store, cultivationUnitId]);

  const raw = cultivationUnitId ? store.cultivationUnits.get(cultivationUnitId) : undefined;
  const data: ICultivationUnitDetail | undefined = raw ? mapMstCultivationUnitToDetail(raw) : undefined;
  const isLoading = Boolean(
    cultivationUnitId && ui.cultivationUnitId === cultivationUnitId && ui.isLoading,
  );

  return {
    data,
    isLoading,
    error: ui.cultivationUnitId === cultivationUnitId ? ui.error : null,
  };
};
