import { useCallback } from "react";

import { useSelector } from "react-redux";

import { useDispatch } from "./store";

import type { IStoreState } from "@/interfaces/IStore";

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
