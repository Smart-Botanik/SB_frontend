import { useCallback, useState } from "react";

import { useAppRouter } from "./ui";
import { useDiary } from "./useDiary";

import type { ICreateDiaryForm } from "@/interfaces";

import { useRootMstStore } from "@/core/store-mst/provider";

export const useEditDiary = (diaryId?: string) => {
  const store = useRootMstStore();
  const { data, isLoading } = useDiary(diaryId);
  const [isSaving, setIsSaving] = useState(false);
  const [isFailed, setIsFailed] = useState(false);
  const { goToDiaryPage } = useAppRouter();

  const editDiary = useCallback(
    async (diaryForm: ICreateDiaryForm) => {
      if (!diaryId) {
        return;
      }

      setIsSaving(true);
      setIsFailed(false);

      try {
        await store.updateDiary(diaryId, {
          title: diaryForm.title?.trim() ? diaryForm.title.trim() : undefined,
          body: diaryForm.description?.trim() ? diaryForm.description.trim() : undefined,
        });

        void store.fetchDiary(diaryId);
        goToDiaryPage(diaryId);
      } catch (error) {
        console.error("Failed to update diary:", error);
        setIsFailed(true);
        throw error;
      } finally {
        setIsSaving(false);
      }
    },
    [diaryId, goToDiaryPage, store],
  );

  return {
    data,
    editDiary,
    isFailed,
    isLoading,
    isSaving,
  };
};
