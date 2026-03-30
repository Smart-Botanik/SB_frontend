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
      try {
        const diaryData = await createDiary({
          input: {
            title: diaryForm.title ?? null,
            body: diaryForm.description ?? "",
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
