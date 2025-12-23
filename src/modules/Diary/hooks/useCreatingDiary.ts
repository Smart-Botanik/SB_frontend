import { useCallback } from "react";

import type { ICreateDiaryForm } from "@/interfaces";

import { useCreateDiaryMutation } from "@/core/api";
import { useAppRouter, useAppSelector } from "@/core/hooks";

export const useCreatingDiary = () => {
  const [createDiary, { isLoading, isError }] = useCreateDiaryMutation();
  const { goToDiaryPage } = useAppRouter();
  const userId = useAppSelector(state => state.user.userData?.id);

  const handleCreateDiary = useCallback(
    (diaryForm: ICreateDiaryForm) => {
      createDiary({
        diaryForm,
        userId,
      }).then(({ data }) => {
        goToDiaryPage(data?.id);
      });
    },
    [createDiary, goToDiaryPage, userId]
  );

  return {
    isCreating: isLoading,
    isCreatingFailed: isError,
    createDiary: handleCreateDiary,
  };
};
