import { useCallback } from "react";

import { useDeleteDiaryMutation } from "@/core/api";

export const useDeleteDiaryRequests = () => {
  const [deleteDiary, { isLoading: isDeletingDiary }] =
    useDeleteDiaryMutation();
  const handleDeleteDiary = useCallback(
    async (diaryId: string) => {
      await deleteDiary({ diaryId }).unwrap();
    },
    [deleteDiary]
  );

  return {
    deleteDiary: handleDeleteDiary,
    isDeletingDiary,
  };
};
