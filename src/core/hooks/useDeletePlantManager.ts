import { useCallback } from "react";

import { useSelector } from "react-redux";

import { useDispatch } from "./store";

import type { IStoreState } from "@/interfaces/IStore";

import { plantsSlice } from "@/core/store";

export const useDeletePlantManager = () => {
  const dispatch = useDispatch();
  const deletePlantId = useSelector(
    (state: IStoreState) => state.plants.deletePlantId
  );

  const setDeletePlantId = useCallback(
    (plantId: string | null) => {
      dispatch(plantsSlice.actions.setDeletePlantId(plantId));
    },
    [dispatch]
  );

  const resetDeletePlantId = useCallback(() => {
    setDeletePlantId(null);
  }, [setDeletePlantId]);

  return {
    deletePlantId,
    isDeletePlantOpen: !!deletePlantId,
    resetDeletePlantId,
    setDeletePlantId,
  };
};
