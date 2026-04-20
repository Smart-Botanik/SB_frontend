import { useCallback } from "react";

import { useCleanDeleteDiaryMutation } from "@/core/api";

export const useDeleteDiaryRequests = () => {
  const [deleteDiary, { isLoading: isDeletingDiary }] = useCleanDeleteDiaryMutation();
  const handleDeleteDiary = useCallback(
    async (diaryId: string) => {
      await deleteDiary({ id: diaryId }).unwrap();
    },
    [deleteDiary]
  );

  return {
    deleteDiary: handleDeleteDiary,
    isDeletingDiary,
  };
};
