import { useCallback } from "react";

import { useParams } from "react-router-dom";

import type { ICreatePlantForm, IPlant } from "@/interfaces";

import { useCreatePlantMutation } from "@/core/api";

export const useCreatingPlant = () => {
  const { diaryId } = useParams();
  const [createPlantMutation, { isLoading, isError }] = useCreatePlantMutation();
  const createPlants = useCallback(
    (plants: IPlant[], diaryId: string) => {
      return Promise.all(
        plants.map(plant =>
          createPlantMutation({
            diaryId,
            plantForm: plant,
          }).unwrap()
        )
      );
    },
    [createPlantMutation]
  );
  const createPlant = useCallback(
    (plantForm: ICreatePlantForm) => {
      return createPlantMutation({
        diaryId: diaryId ?? "",
        plantForm,
      }).unwrap();
    },
    [createPlantMutation, diaryId]
  );

  return {
    isCreating: isLoading,
    isCreatingFailed: isError,
    createPlants,
    createPlant,
  };
};
