import { useCallback } from "react";

import { useCreatePlant } from "@/modules/Plants/hooks";
import { useDiary } from "@/modules/Diary/hooks";

import type { ICreateDiaryForm, TId } from "@/interfaces";

import { useUpdateDiaryMutation } from "@/core/api";
import { useAppRouter } from "@/core/hooks";
import {
  mapDiaryFormToDto,
  mapPlantsToReadyPlants,
  mapPlantsToPlantIds,
  separateNewAndExistingPlants,
} from "@/core/utils";

export const useEditDiary = (diaryId?: string) => {
  const { data, isLoading } = useDiary(diaryId);
  const [updateDiary, { isLoading: isSaving, isError: isFailed }] = useUpdateDiaryMutation();
  const { createPlants } = useCreatePlant();
  const { goToDiaryPage } = useAppRouter();

  const editDiary = useCallback(
    async ({ plants, ...diaryForm }: ICreateDiaryForm) => {
      if (!diaryId) {
        return;
      }

      try {
        // 1. Разделяем растения на новые и существующие
        const { newPlants, existingPlants } = separateNewAndExistingPlants(plants);

        // 2. Преобразуем новые растения (ITemporaryPlant -> IPlant) для создания
        const readyNewPlants = mapPlantsToReadyPlants(newPlants);

        // 3. Создаем новые растения
        let createdPlants: TId[] = [];
        if (readyNewPlants.length > 0) {
          createdPlants = await createPlants(readyNewPlants, diaryId);
        }

        // 4. Собираем массив всех plant IDs:
        // - ID из только что созданных растений
        // - ID из существующих растений (массив может отличаться, если пользователь удалил что-то)
        const createdPlantIds = createdPlants
          .map(plant => plant.id)
          .filter((id): id is string => !!id);
        const existingPlantIds = mapPlantsToPlantIds(existingPlants);
        const allPlantIds = [...createdPlantIds, ...existingPlantIds];

        // 5. Преобразуем форму дневника в DTO (plants передадим отдельно)
        const diaryDto = mapDiaryFormToDto(diaryForm);

        // 6. Обновляем дневник с учетом всех растений (переопределяем plants из DTO)
        await updateDiary({
          documentId: diaryId,
          ...diaryDto,
          plants: allPlantIds, // Переопределяем plants, так как mapDiaryFormToDto устанавливает пустой массив
        }).unwrap();

        // 7. Перенаправляем на страницу дневника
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
