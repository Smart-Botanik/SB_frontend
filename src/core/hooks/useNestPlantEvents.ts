import { useEffect } from "react";

import type { Event } from "@growing/contracts";

import { useRootMstStore } from "@/core/store-mst/provider";
import { mapEventModelToEvent } from "@/core/utils/eventMappingUtils";

const DEFAULT_PAGE = { limit: 50, offset: 0 } as const;

/** Nest events page for a plant target. Wrap consumer in `observer()`. */
export const useNestPlantEvents = (nestPlantId?: string) => {
  const store = useRootMstStore();
  const ui = store.nestEventsListUi;
  const trimmedId = nestPlantId?.trim() ?? "";

  useEffect(() => {
    if (!trimmedId) {
      return;
    }

    void store.fetchNestEventsPage({
      targetType: "Plant",
      targetId: trimmedId,
      ...DEFAULT_PAGE,
    });
  }, [store, trimmedId]);

  const events: Event[] = store.nestEventsForList.map(mapEventModelToEvent);

  return {
    events,
    total: ui.total,
    isLoading: ui.isLoading,
    isLoaded: ui.isLoaded,
    error: ui.error,
    refetch: () =>
      trimmedId
        ? store.fetchNestEventsPage({
            targetType: "Plant",
            targetId: trimmedId,
            ...DEFAULT_PAGE,
            networkOnly: true,
          })
        : Promise.resolve(),
  };
};
