import { useCallback } from "react";

import type { ICreateDiaryForm, TId } from "@/interfaces";

import { useUpdateDiaryMutation } from "@/core/api";
import { useAppRouter } from "./ui";
import { useCreatePlant } from "./useCreatePlant";
import { useDiary } from "./useDiary";
import {
  mapDiaryFormToDto,
  mapPlantsToReadyPlants,
  mapPlantsToPlantIds,
  separateNewAndExistingPlants,
} from "@/core/utils";

export const useEditDiary = (diaryId?: string) => {
  const { data, isLoading } = useDiary(diaryId);
  const [updateDiary, { isLoading: isSaving, isError: isFailed }] =
    useUpdateDiaryMutation();
  const { createPlants } = useCreatePlant(diaryId);
  const { goToDiaryPage } = useAppRouter();

  const editDiary = useCallback(
    async ({ plants, ...diaryForm }: ICreateDiaryForm) => {
      if (!diaryId) {
        return;
      }

      try {
        const { newPlants, existingPlants } =
          separateNewAndExistingPlants(plants);
        const readyNewPlants = mapPlantsToReadyPlants(newPlants);

        let createdPlants: TId[] = [];
        if (readyNewPlants.length > 0) {
          createdPlants = await createPlants(readyNewPlants, diaryId);
        }

        const createdPlantIds = createdPlants
          .map(plant => plant.id)
          .filter((id): id is string => !!id);
        const existingPlantIds = mapPlantsToPlantIds(existingPlants);
        const allPlantIds = [...createdPlantIds, ...existingPlantIds];

        const diaryDto = mapDiaryFormToDto(diaryForm);

        await updateDiary({
          documentId: diaryId,
          ...diaryDto,
          plants: allPlantIds,
        }).unwrap();

        goToDiaryPage(diaryId);
      } catch (error) {
        console.error("Failed to update diary:", error);
        throw error;
      }
    },
    [diaryId, goToDiaryPage, updateDiary, createPlants]
  );

  return {
    data,
    editDiary,
    isFailed,
    isLoading,
    isSaving,
  };
};
