import { useCallback } from "react";

import { useAppRouter } from "./ui";

import type { ICreateDiaryForm } from "@/interfaces";

import { useCleanCreateDiaryMutation } from "@/core/api";

export const useCreateDiary = () => {
  const [createDiary, { isLoading: isCreatingDiary, isError: isDiaryError }] =
    useCleanCreateDiaryMutation();
  const { goToDiaryPage } = useAppRouter();

  const handleCreateDiary = useCallback(
    async (diaryForm: ICreateDiaryForm) => {
      const body = diaryForm.description?.trim() ?? "";
      if (!body) {
        return;
      }

      try {
        const diaryData = await createDiary({
          input: {
            title: diaryForm.title?.trim() ? diaryForm.title.trim() : undefined,
            body,
          },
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
