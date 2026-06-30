import { useEffect } from "react";

import type { Event } from "@growing/contracts";

import { useRootMstStore } from "@/core/store-mst/provider";
import { mapEventModelToEvent } from "@/core/utils/eventMappingUtils";

const DEFAULT_PAGE = { limit: 50, offset: 0 } as const;
const TARGET_TYPE = "CultivationUnit";

/** Nest events list for a cultivation unit. Wrap consumer in `observer()`. */
export const useCultivationUnitEvents = (cultivationUnitId?: string) => {
  const store = useRootMstStore();
  const ui = store.nestEventsListUi;
  const trimmedId = cultivationUnitId?.trim() ?? "";

  useEffect(() => {
    if (!trimmedId) {
      return;
    }

    void store.fetchNestEventsPage({
      targetType: TARGET_TYPE,
      targetId: trimmedId,
      ...DEFAULT_PAGE,
    });
  }, [store, trimmedId]);

  const events: Event[] =
    ui.targetType === TARGET_TYPE && ui.targetId === trimmedId
      ? store.nestEventsForList.map(mapEventModelToEvent)
      : [];

  return {
    events,
    total: ui.targetType === TARGET_TYPE && ui.targetId === trimmedId ? ui.total : 0,
    isLoading: ui.targetType === TARGET_TYPE && ui.targetId === trimmedId ? ui.isLoading : false,
    isLoaded: ui.targetType === TARGET_TYPE && ui.targetId === trimmedId ? ui.isLoaded : false,
    error: ui.targetType === TARGET_TYPE && ui.targetId === trimmedId ? ui.error : null,
    refetch: () =>
      trimmedId
        ? store.fetchNestEventsPage({
            targetType: TARGET_TYPE,
            targetId: trimmedId,
            ...DEFAULT_PAGE,
            networkOnly: true,
          })
        : Promise.resolve(),
  };
};
