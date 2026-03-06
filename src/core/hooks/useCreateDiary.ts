import { useCallback } from "react";

import type { ICreateDiaryForm } from "@/interfaces";

import { useCreateDiaryMutation } from "@/core/api";
import { useAppRouter } from "./ui";

export const useCreateDiary = () => {
  const [createDiary, { isLoading: isCreatingDiary, isError: isDiaryError }] =
    useCreateDiaryMutation();
  const { goToDiaryPage } = useAppRouter();

  const handleCreateDiary = useCallback(
    async (diaryForm: ICreateDiaryForm) => {
      try {
        const diaryData = await createDiary({
          diaryForm,
        }).unwrap();

        goToDiaryPage(diaryData?.id);
      } catch (error) {
        console.error("Failed to create diary or plants:", error);
      }
    },
    [createDiary, goToDiaryPage]
  );

  return {
    createDiary: handleCreateDiary,
    isCreating: isCreatingDiary,
    isCreatingFailed: isDiaryError,
  };
};
