import React, { useCallback } from "react";

import { useParams } from "react-router-dom";

import {
  useDeleteDiaryMutation,
  useDeletePlantMutation,
  useReadDiaryQuery,
  useReadPlantQuery,
} from "@/core/api";
import { useAppRouter, useAppSelector, useDispatch } from "@/core/hooks";
import { diariesSlice, plantsSlice } from "@/core/store";
import { DeleteDiaryModal } from "@/modules/Diary/components/organisms";
import { DeletePlantModal } from "@/modules/Plants/components/organisms";

export const ModalsManager: React.FC = () => {
  const { diaryId } = useParams();
  const dispatch = useDispatch();

  const deletePlantId = useAppSelector(state => state.plants.deletePlantId);
  const deleteDiaryId = useAppSelector(state => state.diaries.deleteDiaryId);

  const handleCloseDeletePlantModal = useCallback(() => {
    dispatch(plantsSlice.actions.setDeletePlantId(null));
    
  }, [dispatch]);

  const handleCloseDeleteDiaryModal = useCallback(() => {
    dispatch(diariesSlice.actions.setDeleteDiaryId(null));
  }, [dispatch]);





  return (
    <>
      <DeletePlantModal
        open={!!deletePlantId}
        onClose={handleCloseDeletePlantModal}
        diaryId={diaryId ?? ''}
        plantId={deletePlantId ?? ''}
      />
      <DeleteDiaryModal
        open={!!deleteDiaryId}
        diaryId={diaryId ?? ''}
        onClose={handleCloseDeleteDiaryModal}
      />
    </>
  );
};
