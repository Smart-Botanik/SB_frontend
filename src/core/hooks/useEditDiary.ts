import { useCallback } from "react";

import { useAppRouter } from "./ui";
import { useDiary } from "./useDiary";

import type { ICreateDiaryForm } from "@/interfaces";

import { useUpdateDiaryMutation } from "@/core/api";
import { mapDiaryFormToDto } from "@/core/utils";

export const useEditDiary = (diaryId?: string) => {
  const { data, isLoading } = useDiary(diaryId);
  const [updateDiary, { isLoading: isSaving, isError: isFailed }] = useUpdateDiaryMutation();
  const { goToDiaryPage } = useAppRouter();

  const editDiary = useCallback(
    async (diaryForm: ICreateDiaryForm) => {
      if (!diaryId) {
        return;
      }

      try {
        const diaryDto = mapDiaryFormToDto(diaryForm);

        await updateDiary({
          documentId: diaryId,
          ...diaryDto,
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
