import { useCallback, useState } from "react";

import { useAppRouter } from "./ui";

import type { ICreateDiaryForm } from "@/interfaces";

import { useRootMstStore } from "@/core/store-mst/provider";

export type UseCreateDiaryOptions = {
  onSuccess?: (diaryId: string) => void;
};

export const useCreateDiary = (options?: UseCreateDiaryOptions) => {
  const store = useRootMstStore();
  const [isCreating, setIsCreating] = useState(false);
  const [isCreatingFailed, setIsCreatingFailed] = useState(false);
  const { goToDiaryPage } = useAppRouter();
  const onSuccess = options?.onSuccess;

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

        if (onSuccess) {
          onSuccess(diaryData.id);
        } else {
          goToDiaryPage(diaryData.id);
        }
      } catch (error) {
        console.error("Failed to create diary or plants:", error);
        setIsCreatingFailed(true);
      } finally {
        setIsCreating(false);
      }
    },
    [store, goToDiaryPage, onSuccess],
  );

  return {
    createDiary: handleCreateDiary,
    isCreating,
    isCreatingFailed,
  };
};
