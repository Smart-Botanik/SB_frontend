import { useCallback } from "react";

import type { ICreatePlantForm, IPlant } from "@/interfaces";

import { useCreatePlantMutation } from "@/core/api";

/**
 * Хук создания растения/растений.
 * @param diaryId — ID дневника (опционально). Для createPlant используется этот ID.
 *   Для createPlants diaryId передаётся в вызов функции.
 */
export const useCreatePlant = (diaryId?: string) => {
  const [createPlantMutation, { isLoading, isError }] = useCreatePlantMutation();

  const createPlants = useCallback(
    (plants: IPlant[], targetDiaryId: string) => {
      return Promise.all(
        plants.map(plant =>
          createPlantMutation({
            diaryId: targetDiaryId,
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
    createPlant,
    createPlants,
    isCreating: isLoading,
    isCreatingFailed: isError,
  };
};
