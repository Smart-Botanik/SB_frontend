import { useEffect, useMemo } from "react";

import { plantNestMonthCacheKey } from "@growing/mst-models";
import type { EventModelType } from "@growing/mst-models";

import { useRootMstStore } from "@/core/store-mst/provider";
import { mapEventModelToEvent } from "@/core/utils/eventMappingUtils";
import {
  mapNestEventsToPlantEvents,
  plantEventsMonthKey,
} from "@/core/utils/nestEventMappingUtils";

/** Nest runtime events for calendar month (mapped to legacy shape for cells). Wrap in `observer()`. */
export const usePlantEventsCalendar = (plantId: string, month: Date) => {
  const store = useRootMstStore();
  const trimmedId = plantId.trim();
  const monthKey = plantEventsMonthKey(month);
  const cacheKey = plantNestMonthCacheKey(trimmedId, monthKey);
  const ui = store.plantNestMonthUi.get(cacheKey);

  useEffect(() => {
    if (!trimmedId) {
      return;
    }
    void store.fetchPlantNestEventsMonth({ plantId: trimmedId, monthKey });
  }, [store, trimmedId, monthKey]);

  const events = useMemo(() => {
    const ids = store.plantNestMonthEventIds(trimmedId, monthKey);
    const nestEvents = ids
      .map((id: string) => store.events.get(id))
      .filter((event: EventModelType | undefined): event is EventModelType => event != null)
      .map(mapEventModelToEvent);

    return mapNestEventsToPlantEvents(nestEvents);
  }, [store, trimmedId, monthKey, ui?.isLoaded, ui?.isLoading]);

  return {
    events,
    isLoading: ui?.isLoading ?? false,
    error: ui?.error ?? null,
    refetch: () =>
      store.fetchPlantNestEventsMonth({
        plantId: trimmedId,
        monthKey,
        networkOnly: true,
      }),
  };
};
