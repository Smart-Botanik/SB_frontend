import { useState } from "react";


import type { IDiaryPreview } from "@/interfaces";
import type { Diary } from "@growing/contracts";

import { useCleanDiariesQuery } from "@/core/api";

const PAGE_SIZE = 5;
const DEFAULT_PAGE = 1;
const DEFAULT_PAGINATION = {
  page: DEFAULT_PAGE,
  pageSize: PAGE_SIZE,
  total: 0,
  pageCount: 0,
};

export const useDiaries = () => {
  const [page, setPage] = useState(DEFAULT_PAGE);
  const limit = PAGE_SIZE;
  const offset = (page - 1) * PAGE_SIZE;
  const { data, isLoading, isSuccess } = useCleanDiariesQuery({ limit, offset });

  const diaries: IDiaryPreview[] = (data ?? []).map(mapCleanDiaryToDiaryPreview);

  const pagination = {
    page,
    pageSize: PAGE_SIZE,
    total: data?.length ?? 0,
    pageCount: 1,
  };

  return {
    diaries,
    isLoaded: isSuccess,
    isLoading,
    pagination: data ? pagination : DEFAULT_PAGINATION,
    setPage,
  };
};

const mapCleanDiaryToDiaryPreview = (diary: Diary): IDiaryPreview => {
  return {
    id: diary.id,
    title: diary.title ?? "",
    createdAt: diary.createdAt,
    description: diary.body,
    poster: { url: "" },
    locations: [],
  };
};
