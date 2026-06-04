import { useCallback } from "react";

import { useRootMstStore } from "@/core/store-mst/provider";

/** Wrap consumer in `observer()` for reactive updates. */
export const useDeletePlantManager = () => {
  const uiModals = useRootMstStore().uiModals;

  const setDeletePlantId = useCallback(
    (plantId: string | null) => {
      uiModals.setDeletePlantId(plantId);
    },
    [uiModals],
  );

  const resetDeletePlantId = useCallback(() => {
    uiModals.resetDeletePlantId();
  }, [uiModals]);

  return {
    deletePlantId: uiModals.deletePlantId,
    isDeletePlantOpen: uiModals.isDeletePlantOpen,
    resetDeletePlantId,
    setDeletePlantId,
  };
};
