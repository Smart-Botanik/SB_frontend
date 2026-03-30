import { skipToken } from "@reduxjs/toolkit/query";


import type { IDiary } from "@/interfaces";
import type { Diary } from "@growing/contracts";

import { useCleanDiaryQuery } from "@/core/api";

export const useDiary = (diaryId?: string) => {
  const { data, isLoading } = useCleanDiaryQuery(diaryId ? { id: diaryId } : (skipToken as any));

  const mapped: IDiary | undefined = data ? mapCleanDiaryToDiary(data) : undefined;

  return {
    data: mapped,
    isLoading,
  };
};

const mapCleanDiaryToDiary = (diary: Diary): IDiary => {
  return {
    id: diary.id,
    title: diary.title ?? "",
    createdAt: diary.createdAt,
    description: diary.body,
    poster: { url: "" },
    locations: [],
  };
};
