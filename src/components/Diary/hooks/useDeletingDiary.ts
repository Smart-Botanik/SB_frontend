import { useCallback } from "react";

import { useSelector } from "react-redux";

import { type IStoreState } from "@/interfaces/IStore";

import { useDeleteDiaryMutation } from "@/api";
import { useDispatch } from "@/hooks";
import {
  // deletePlant as deletePlantThunk,
  resetDeletingDiaryIdAction,
  setDeletingDiaryIdAction,
} from "@/store";


// import { IStoreState } from "@/interfaces/IStore";

export const useDeletingDiary = () => {
  const dispatch = useDispatch();
  const [deleteDiary, { isLoading }] = useDeleteDiaryMutation();
  // const isDelitting = useSelector(
  //   (state: IStoreState) =>
  //     state.plantTags.deleting.status === ELoadingState.PENDING
  // );
  const deletingDiaryId = useSelector(
    (state: IStoreState) => state.diaries.deletingDiaryId
  );

  // const deletePlant = useCallback(
  //   (plantId: string) => {
  //     dispatch(deletePlantThunk({ plantId }));
  //   },
  //   [dispatch]
  // );

  const resetDeletingDiaryId = useCallback(() => {
    dispatch(resetDeletingDiaryIdAction());
  }, [dispatch]);

  const setDeletingDiaryId = useCallback(
    (diaryId: string) => {
      dispatch(setDeletingDiaryIdAction(diaryId));
    },
    [dispatch]
  );

  return {
    isDelitting: isLoading,
    deleteDiary,
    deletingDiaryId,
    setDeletingDiaryId,
    resetDeletingDiaryId,
  };
};
