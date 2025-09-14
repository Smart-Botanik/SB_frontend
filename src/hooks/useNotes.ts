import { useState } from "react";
import { useReadNotesQuery } from "@/api";

import type { IPagination } from "@/interfaces";

const OFFSET = 15;

export const useNotes = (diaryId: string, startPage = 1) => {
  const [pagination, setPagination] = useState<IPagination>({
    start: startPage,
    limit: OFFSET,
  });
  const setPage = (page: number) =>
    setPagination({
      start: page,
      limit: page * OFFSET,
    });
  const { data: notes, isLoading } = useReadNotesQuery({ diaryId, pagination });
  const total = 50;

  return {
    page: pagination.start,
    notes,
    isLoading,
    total,

    setPage,
  };
};
