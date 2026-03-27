import { useCallback } from "react";

import type { ICreateDiaryForm } from "@/interfaces";

import { useCleanCreateDiaryMutation } from "@/core/api";
import { useCleanCreatePlantMutation } from "@/core/api";
import { useAppRouter } from "./ui";

export const useCreateDiary = () => {
  const [createDiary, { isLoading: isCreatingDiary, isError: isDiaryError }] =
    useCleanCreateDiaryMutation();
  const [createPlant] = useCleanCreatePlantMutation();
  const { goToDiaryPage } = useAppRouter();

  const handleCreateDiary = useCallback(
    async (diaryForm: ICreateDiaryForm) => {
      try {
        let plantId = diaryForm.plantId;

        if (!plantId) {
          const plantName = diaryForm.plantName?.trim();
          if (!plantName) {
            throw new Error("Missing plantId or plantName");
          }

          const plant = await createPlant({ input: { name: plantName } }).unwrap();
          plantId = plant.id;
        }

        const diaryData = await createDiary({
          input: {
            plantId,
            title: diaryForm.title ?? null,
            body: diaryForm.description ?? "",
          },
        }).unwrap();

        goToDiaryPage(diaryData?.id);
      } catch (error) {
        console.error("Failed to create diary or plants:", error);
      }
    },
    [createDiary, createPlant, goToDiaryPage]
  );

  return {
    createDiary: handleCreateDiary,
    isCreating: isCreatingDiary,
    isCreatingFailed: isDiaryError,
  };
};
