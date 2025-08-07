import { useCallback } from "react";
import { useSelector } from "react-redux";

import { useDispatch } from "../../common/stores";
import {
  // deletePlant as deletePlantThunk,
  resetDeletingPlantIdAction,
  setDeletingPlantIdAction,
} from "../stores";

import { useDeletePlantMutation } from "../api/plantsApi";

// import { IStoreState } from "@/interfaces/IStore";
import { type IStoreState } from "@/interfaces/IStore";

export const useDeletingPlant = () => {
  const dispatch = useDispatch();
  const [deletePlant, { isLoading }] = useDeletePlantMutation();
  // const isDelitting = useSelector(
  //   (state: IStoreState) =>
  //     state.plantTags.deleting.status === ELoadingState.PENDING
  // );
  const deletingPlantId = useSelector(
    (state: IStoreState) => state.plants.deletingPlantId
  );

  // const deletePlant = useCallback(
  //   (plantId: string) => {
  //     dispatch(deletePlantThunk({ plantId }));
  //   },
  //   [dispatch]
  // );

  const resetDeletingPlantId = useCallback(() => {
    dispatch(resetDeletingPlantIdAction());
  }, [dispatch]);

  const setDeletingPlantId = useCallback(
    (plantId: string) => {
      dispatch(setDeletingPlantIdAction(plantId));
    },
    [dispatch]
  );

  return {
    isDelitting: isLoading,
    deletePlant,
    deletingPlantId,
    setDeletingPlantId,
    resetDeletingPlantId,
  };
};
