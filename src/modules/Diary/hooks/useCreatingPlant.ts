import { useCallback } from "react";

import { useParams } from "react-router-dom";

import type { ICreatePlantForm } from "@/interfaces";

import { useCreatePlantMutation } from "@/core/api";
import { useAppRouter } from "@/core/hooks";

export const useCreatingPlant = () => {
  const { diaryId } = useParams();
  const [createPlantMutation, { isLoading, isError }] = useCreatePlantMutation();
  const { goToDiaryPage } = useAppRouter();
  const createPlant = useCallback(
    async (plantForm: ICreatePlantForm) => {
      try {
        const plantData = await createPlantMutation({
          diaryId: diaryId ?? "",
          plantForm,
        }).unwrap();

        if (diaryId) {
          goToDiaryPage(diaryId);
        }
      } catch (error) {
        console.error("Failed to create plant:", error);
      }
    },
    [createPlantMutation, diaryId, goToDiaryPage]
  );

  return {
    isCreating: isLoading,
    isCreatingFailed: isError,
    createPlant,
  };
};
