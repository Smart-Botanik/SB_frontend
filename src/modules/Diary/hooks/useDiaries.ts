import { useState } from "react";

import { useGetDiariesPreviewsQuery } from "@/core/api";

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
  const { data, isLoading, isSuccess } = useGetDiariesPreviewsQuery({
    page,
    pageSize: PAGE_SIZE,
  });

  console.log("data", data);

  return {
    pagination: data?.pagination ?? DEFAULT_PAGINATION,
    diaries: data?.diaries ?? [],
    isLoading,
    isLoaded: isSuccess,
    setPage,
  };
};
