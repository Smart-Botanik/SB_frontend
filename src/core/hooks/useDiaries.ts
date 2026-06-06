import { useCallback, useEffect } from "react";

import type { Location } from "@growing/contracts";
import type { DiaryModelType } from "@growing/mst-models";

import type { IPagination } from "@/interfaces";
import type { IDiaryPreview } from "@/interfaces/Diary/IDiary";

import { useRootMstStore } from "@/core/store-mst/provider";
import { mapNestDiaryToPreview } from "@/core/utils/diaryMappingUtils";

const DEFAULT_PAGE = 1;
const DEFAULT_PAGE_SIZE = 5;

const DEFAULT_PAGINATION: IPagination = {
  page: DEFAULT_PAGE,
  pageSize: DEFAULT_PAGE_SIZE,
  total: 0,
  pageCount: 0,
};

function mapDiaryModelToPreview(diary: DiaryModelType): IDiaryPreview {
  return mapNestDiaryToPreview({
    id: diary.id,
    title: diary.title,
    body: diary.body ?? "",
    current: (diary.current as Record<string, unknown> | null | undefined) ?? null,
    createdAt: String(diary.createdAt),
    plants: diary.plants?.map(p => ({ id: p.id })) ?? null,
    locations:
      diary.locations?.map(loc => ({
        id: loc.id,
        name: loc.name ?? "",
        status: loc.status as Location["status"],
        ...(loc.wateringType != null && { wateringType: loc.wateringType }),
      })) ?? null,
  });
}

/**
 * Diaries list via mst-gql (`@growing/mst-models`).
 * Consumer component should be wrapped in `observer()` from `mobx-react-lite`.
 */
export const useDiaries = () => {
  const store = useRootMstStore();
  const ui = store.diariesListUi;

  useEffect(() => {
    void store.fetchDiariesPage(ui.page);
  }, [store, ui.page]);

  const setPage = useCallback(
    (page: number) => {
      void store.fetchDiariesPage(page);
    },
    [store],
  );

  const pageSize = ui.pageSize;
  const pageModels = store.diariesForCurrentPage;
  const diaries: IDiaryPreview[] = pageModels.map(mapDiaryModelToPreview);

  const total = ui.hasNextPage
    ? ui.page * pageSize + 1
    : (ui.page - 1) * pageSize + pageModels.length;
  const pageCount = Math.max(1, Math.ceil(total / pageSize));

  const pagination: IPagination = ui.isLoaded
    ? {
        page: ui.page,
        pageSize,
        total,
        pageCount,
      }
    : DEFAULT_PAGINATION;

  return {
    diaries,
    isLoaded: ui.isLoaded,
    isLoading: ui.isLoading,
    pagination,
    setPage,
    error: ui.error,
  };
};
