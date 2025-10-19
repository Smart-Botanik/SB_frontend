import { useState } from "react";

import type { IPagination } from "@/interfaces";

import { useReadNotesQuery } from "@/api";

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
  const { data, isLoading } = useReadNotesQuery({ diaryId, pagination });
  const total = 50;

  console.log("notes", data);

  return {
    page: pagination.start,
    notes: data?.data.notes,
    isLoading,
    total,

    setPage,
  };
};
