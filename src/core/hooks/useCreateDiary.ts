import { useCallback } from "react";

import type { ICreateDiaryForm } from "@/interfaces";

import {
  useCreateDiaryMutation,
  useCreatePlantMutation,
} from "@/core/api";
import { useAppRouter } from "./ui";

export const useCreateDiary = () => {
  const [createDiary, { isLoading: isCreatingDiary, isError: isDiaryError }] =
    useCreateDiaryMutation();
  const [createPlant, { isLoading: isCreatingPlant }] = useCreatePlantMutation();
  const { goToDiaryPage } = useAppRouter();

  const handleCreateDiary = useCallback(
    async (diaryForm: ICreateDiaryForm) => {
      try {
        const diaryData = await createDiary({
          diaryForm,
        }).unwrap();

        if (diaryData?.id && diaryForm.plants && diaryForm.plants.length > 0) {
          await Promise.all(
            diaryForm.plants.map(plant =>
              createPlant({
                diaryId: diaryData.id,
                plantForm: {
                  product: plant.product,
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
    createDiary: handleCreateDiary,
    isCreating: isCreatingDiary || isCreatingPlant,
    isCreatingFailed: isDiaryError,
  };
};
