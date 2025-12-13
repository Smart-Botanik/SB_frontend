import { useState } from "react";

import type { TPaginationParams } from "@/interfaces";

import { useReadNotesQuery } from "@/core/api";

const PAGE_OFFSET = 30;
const START_PAGE = 1;

export const useNotes = (diaryId?: string) => {
  const [pagination, setPagination] = useState<TPaginationParams>({
    page: START_PAGE,
    pageSize: PAGE_OFFSET,
  });

  const setPage = (page: number) =>
    setPagination({
      page: page,
      pageSize: page * PAGE_OFFSET,
    });
  const { data, isLoading } = useReadNotesQuery(
    { diaryId: diaryId ?? "", pagination },
    { skip: !diaryId }
  );

  return {
    pagination: data?.pagination,
    notes: data?.notes || [],
    isLoading,

    setPage,
  };
};
