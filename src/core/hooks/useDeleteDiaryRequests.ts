import { useCallback, useState } from "react";

import { useRootMstStore } from "@/core/store-mst/provider";

export const useDeleteDiaryRequests = () => {
  const store = useRootMstStore();
  const [isDeletingDiary, setIsDeletingDiary] = useState(false);

  const handleDeleteDiary = useCallback(
    async (diaryId: string) => {
      setIsDeletingDiary(true);
      try {
        await store.deleteDiary(diaryId);
        void store.fetchDiariesPage(store.diariesListUi.page);
      } finally {
        setIsDeletingDiary(false);
      }
    },
    [store],
  );

  return {
    deleteDiary: handleDeleteDiary,
    isDeletingDiary,
  };
};
