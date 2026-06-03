import { useCallback, useState } from "react";

import { useAppRouter } from "./ui";

import type { ICreateDiaryForm } from "@/interfaces";

import { useRootMstStore } from "@/core/store-mst/provider";

export const useCreateDiary = () => {
  const store = useRootMstStore();
  const [isCreating, setIsCreating] = useState(false);
  const [isCreatingFailed, setIsCreatingFailed] = useState(false);
  const { goToDiaryPage } = useAppRouter();

  const handleCreateDiary = useCallback(
    async (diaryForm: ICreateDiaryForm) => {
      const body = diaryForm.description?.trim() ?? "";
      if (!body) {
        return;
      }

      setIsCreating(true);
      setIsCreatingFailed(false);

      try {
        const diaryData = await store.createDiary({
          title: diaryForm.title?.trim() ? diaryForm.title.trim() : undefined,
          body,
        });

        await store.fetchDiariesPage(1, true);
        await store.fetchDiariesForPicker(true);

        goToDiaryPage(diaryData.id);
      } catch (error) {
        console.error("Failed to create diary or plants:", error);
        setIsCreatingFailed(true);
      } finally {
        setIsCreating(false);
      }
    },
    [store, goToDiaryPage],
  );

  return {
    createDiary: handleCreateDiary,
    isCreating,
    isCreatingFailed,
  };
};
