import { useCallback } from "react";

import type { ICreateDiaryForm } from "@/interfaces";

import { useCreateDiaryMutation, useCreatePlantMutation } from "@/core/api";
import { useAppRouter } from "@/core/hooks";

export const useCreatingDiary = () => {
  const [createDiary, { isLoading: isCreatingDiary, isError: isDiaryError }] =
    useCreateDiaryMutation();
  const [createPlant, { isLoading: isCreatingPlant }] = useCreatePlantMutation();
  const { goToDiaryPage } = useAppRouter();

  const handleCreateDiary = useCallback(
    async (diaryForm: ICreateDiaryForm) => {
      try {
        // Шаг 1: Создать Diary
        const diaryData = await createDiary({
          diaryForm,
        }).unwrap();

        // Шаг 2: Создать Plant для каждого выбранного продукта
        if (diaryData?.id && diaryForm.plants && diaryForm.plants.length > 0) {
          await Promise.all(
            diaryForm.plants.map(product =>
              createPlant({
                diaryId: diaryData.id,
                plantForm: {
                  product: product,
                  // Остальные поля будут заполнены позже на странице Diary
                },
              }).unwrap()
            )
          );
        }

        goToDiaryPage(diaryData?.id);
      } catch (error) {
        console.error("Failed to create diary or plants:", error);
      }
    },
    [createDiary, createPlant, goToDiaryPage]
  );

  return {
    isCreating: isCreatingDiary || isCreatingPlant,
    isCreatingFailed: isDiaryError,
    createDiary: handleCreateDiary,
  };
};
