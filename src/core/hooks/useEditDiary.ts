import { useCallback } from "react";

import { useAppRouter } from "./ui";
import { useDiary } from "./useDiary";

import type { ICreateDiaryForm } from "@/interfaces";

import { useCleanUpdateDiaryMutation } from "@/core/api";

export const useEditDiary = (diaryId?: string) => {
  const { data, isLoading } = useDiary(diaryId);
  const [updateDiary, { isLoading: isSaving, isError: isFailed }] = useCleanUpdateDiaryMutation();
  const { goToDiaryPage } = useAppRouter();

  const editDiary = useCallback(
    async (diaryForm: ICreateDiaryForm) => {
      if (!diaryId) {
        return;
      }

      try {
        await updateDiary({
          id: diaryId,
          input: {
            title: diaryForm.title?.trim() ? diaryForm.title.trim() : undefined,
            body: diaryForm.description?.trim() ? diaryForm.description.trim() : undefined,
          },
        }).unwrap();

        goToDiaryPage(diaryId);
      } catch (error) {
        console.error("Failed to update diary:", error);
        throw error;
      }
    },
    [diaryId, goToDiaryPage, updateDiary]
  );

  return {
    data,
    editDiary,
    isFailed,
    isLoading,
    isSaving,
  };
};
