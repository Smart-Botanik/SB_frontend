import { skipToken } from "@reduxjs/toolkit/query";

import type { IDiary } from "@/interfaces";

import { useCleanDiaryQuery } from "@/core/api";
import { mapNestDiaryToIDiary } from "@/core/utils/diaryMappingUtils";

export const useDiary = (diaryId?: string) => {
  const { data, isLoading } = useCleanDiaryQuery(diaryId ? { id: diaryId } : skipToken);

  const mapped: IDiary | undefined = data ? mapNestDiaryToIDiary(data) : undefined;

  return {
    data: mapped,
    isLoading,
  };
};
