import { useEffect } from "react";

import type { IDiary } from "@/interfaces";

import { useRootMstStore } from "@/core/store-mst/provider";
import { mapDiaryModelToIDiary } from "@/core/utils/diaryMappingUtils";

/**
 * Single diary via mst-gql. Consumer should be wrapped in `observer()`.
 */
export const useDiary = (diaryId?: string) => {
  const store = useRootMstStore();
  const ui = store.diaryDetailUi;

  useEffect(() => {
    if (diaryId) {
      void store.fetchDiary(diaryId);
    }
  }, [store, diaryId]);

  const model = diaryId ? store.diaries.get(diaryId) : undefined;
  const mapped: IDiary | undefined = model ? mapDiaryModelToIDiary(model) : undefined;
  const isLoading = Boolean(diaryId && ui.diaryId === diaryId && ui.isLoading);

  return {
    data: mapped,
    isLoading,
    error: ui.diaryId === diaryId ? ui.error : null,
  };
};
