import { useCallback, useEffect, useMemo } from "react";

import { mapEventModelToEvent } from "@/core/utils/eventMappingUtils";
import { useRootMstStore } from "@/core/store-mst/provider";

const DEFAULT_PAGE_SIZE = 20;

/** Nest runtime events timeline with pagination. Wrap consumer in `observer()`. */
export const usePlantEventsTimeline = (plantId: string, pageSize = DEFAULT_PAGE_SIZE) => {
  const store = useRootMstStore();
  const trimmedId = plantId.trim();
  const ui = store.plantNestTimelineUi.get(trimmedId);

  useEffect(() => {
    if (!trimmedId) {
      return;
    }
    void store.fetchPlantNestTimelinePage({ plantId: trimmedId, limit: pageSize });
  }, [store, trimmedId, pageSize]);

  const events = useMemo(
    () => store.plantNestTimelineEvents(trimmedId).map(mapEventModelToEvent),
    [store, trimmedId, ui?.eventIds.length, ui?.total],
  );

  const loadMore = useCallback(async () => {
    if (!trimmedId || !ui || ui.eventIds.length >= ui.total) {
      return;
    }
    await store.fetchPlantNestTimelinePage({
      plantId: trimmedId,
      limit: pageSize,
      append: true,
    });
  }, [store, trimmedId, pageSize, ui?.eventIds.length, ui?.total]);

  return {
    events,
    total: ui?.total ?? 0,
    hasMore: (ui?.eventIds.length ?? 0) < (ui?.total ?? 0),
    isLoading: ui?.isLoading ?? false,
    isLoadingMore: ui?.isLoadingMore ?? false,
    error: ui?.error ?? null,
    loadMore,
    refetch: () =>
      store.fetchPlantNestTimelinePage({
        plantId: trimmedId,
        limit: pageSize,
        networkOnly: true,
      }),
  };
};
