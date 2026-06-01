import { useCallback } from "react";

import { useRootMstStore } from "@/core/store-mst/provider";

/** Wrap consumer in `observer()` for reactive updates. */
export const useDeleteDiaryManager = () => {
  const uiModals = useRootMstStore().uiModals;

  const setDeleteDiaryId = useCallback(
    (diaryId: string | null) => {
      uiModals.setDeleteDiaryId(diaryId);
    },
    [uiModals],
  );

  const resetDeleteDiaryId = useCallback(() => {
    uiModals.resetDeleteDiaryId();
  }, [uiModals]);

  return {
    deleteDiaryId: uiModals.deleteDiaryId,
    isDeleteDiaryOpen: uiModals.isDeleteDiaryOpen,
    resetDeleteDiaryId,
    setDeleteDiaryId,
  };
};
