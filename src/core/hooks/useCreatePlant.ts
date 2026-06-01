import { useCallback, useState } from "react";

import type { ICreatePlantForm, IPlant } from "@/interfaces";

import { useRootMstStore } from "@/core/store-mst/provider";
import {
  mapPlantFormToMstCreateInput,
  mapPlantModelToIPlant,
} from "@/core/utils/plantMappingUtils";

/**
 * Хук создания растения/растений через MST.
 * @param diaryId — ID дневника (опционально). Для createPlant используется этот ID.
 *   Для createPlants diaryId передаётся в вызов функции.
 */
export const useCreatePlant = (diaryId?: string) => {
  const store = useRootMstStore();
  const [isCreating, setIsCreating] = useState(false);
  const [isCreatingFailed, setIsCreatingFailed] = useState(false);

  const createPlants = useCallback(
    async (plants: IPlant[], targetDiaryId: string) => {
      setIsCreating(true);
      setIsCreatingFailed(false);

      try {
        const created = await Promise.all(
          plants.map(plant =>
            store.createPlant(
              mapPlantFormToMstCreateInput(
                {
                  title: plant.title,
                  current_location: plant.current_location,
                  batch: plant.batch,
                },
                targetDiaryId,
              ),
            ),
          ),
        );
        return created.map(mapPlantModelToIPlant);
      } catch (error) {
        setIsCreatingFailed(true);
        throw error;
      } finally {
        setIsCreating(false);
      }
    },
    [store],
  );

  const createPlant = useCallback(
    async (plantForm: ICreatePlantForm) => {
      setIsCreating(true);
      setIsCreatingFailed(false);

      try {
        const created = await store.createPlant(mapPlantFormToMstCreateInput(plantForm, diaryId));
        return mapPlantModelToIPlant(created);
      } catch (error) {
        setIsCreatingFailed(true);
        throw error;
      } finally {
        setIsCreating(false);
      }
    },
    [store, diaryId],
  );

  return {
    createPlant,
    createPlants,
    isCreating,
    isCreatingFailed,
  };
};
