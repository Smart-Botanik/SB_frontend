import { useCallback } from "react";

import { useSelector } from "react-redux";

import type { IStoreState } from "@/interfaces/IStore";

import { useDispatch } from "./store";
import { diariesSlice } from "@/core/store";

export const useDeleteDiaryManager = () => {
  const dispatch = useDispatch();
  const deleteDiaryId = useSelector(
    (state: IStoreState) => state.diaries.deleteDiaryId
  );

  const setDeleteDiaryId = useCallback(
    (diaryId: string | null) => {
      dispatch(diariesSlice.actions.setDeleteDiaryId(diaryId));
    },
    [dispatch]
  );

  const resetDeleteDiaryId = useCallback(() => {
    setDeleteDiaryId(null);
  }, [setDeleteDiaryId]);

  return {
    deleteDiaryId,
    isDeleteDiaryOpen: !!deleteDiaryId,
    resetDeleteDiaryId,
    setDeleteDiaryId,
  };
};
