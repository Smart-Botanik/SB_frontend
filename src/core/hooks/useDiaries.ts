import { useState } from "react";

import type { IPagination } from "@/interfaces";
import type { Diary } from "@growing/contracts";

import { useCleanDiariesQuery } from "@/core/api";
import { mapNestDiaryToPreview } from "@/core/utils/diaryMappingUtils";

const PAGE_SIZE = 5;
const DEFAULT_PAGE = 1;
/** Запрашиваем на одну запись больше, чтобы понять, есть ли следующая страница (API без total). */
const FETCH_LIMIT = PAGE_SIZE + 1;

const DEFAULT_PAGINATION: IPagination = {
  page: DEFAULT_PAGE,
  pageSize: PAGE_SIZE,
  total: 0,
  pageCount: 0,
};

export const useDiaries = () => {
  const [page, setPage] = useState(DEFAULT_PAGE);
  const offset = (page - 1) * PAGE_SIZE;
  const { data, isLoading, isSuccess } = useCleanDiariesQuery({
    limit: FETCH_LIMIT,
    offset,
  });

  const raw: Diary[] = data ?? [];
  const hasNextPage = raw.length > PAGE_SIZE;
  const pageSlice = hasNextPage ? raw.slice(0, PAGE_SIZE) : raw;
  const diaries = pageSlice.map(mapNestDiaryToPreview);

  const total = hasNextPage
    ? page * PAGE_SIZE + 1
    : (page - 1) * PAGE_SIZE + pageSlice.length;
  const pageCount = Math.max(1, Math.ceil(total / PAGE_SIZE));

  const pagination: IPagination = {
    page,
    pageSize: PAGE_SIZE,
    total,
    pageCount,
  };

  return {
    diaries,
    isLoaded: isSuccess,
    isLoading,
    pagination: data !== undefined ? pagination : DEFAULT_PAGINATION,
    setPage,
  };
};
