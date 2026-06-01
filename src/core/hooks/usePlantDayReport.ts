import { useEffect, useMemo } from "react";

import { plantNestDayCacheKey } from "@growing/mst-models";
import type { EventModelType } from "@growing/mst-models";

import type { IDailyReport } from "@/interfaces";

import { useRootMstStore } from "@/core/store-mst/provider";
import { mapEventModelToEvent } from "@/core/utils/eventMappingUtils";
import { buildDailyReport } from "@/core/utils/plantDayReportUtils";
import { mapNestEventsToPlantEvents } from "@/core/utils/nestEventMappingUtils";

/** Nest runtime daily report for a plant. Wrap consumer in `observer()`. */
export const usePlantDayReport = (plantId?: string, date?: string) => {
  const store = useRootMstStore();
  const trimmedPlantId = plantId?.trim() ?? "";
  const trimmedDate = date?.trim() ?? "";
  const cacheKey =
    trimmedPlantId && trimmedDate ? plantNestDayCacheKey(trimmedPlantId, trimmedDate) : "";
  const ui = cacheKey ? store.plantNestDayUi.get(cacheKey) : undefined;

  useEffect(() => {
    if (!trimmedPlantId || !trimmedDate) {
      return;
    }
    void store.fetchPlantNestEventsDay({
      plantId: trimmedPlantId,
      dateKey: trimmedDate,
    });
  }, [store, trimmedPlantId, trimmedDate, cacheKey]);

  const report: IDailyReport | undefined = useMemo(() => {
    if (!trimmedPlantId || !trimmedDate) {
      return undefined;
    }

    const ids = store.plantNestDayEventIds(trimmedPlantId, trimmedDate);
    const nestEvents = ids
      .map((id: string) => store.events.get(id))
      .filter((event: EventModelType | undefined): event is EventModelType => event != null)
      .map(mapEventModelToEvent);
    const legacyShape = mapNestEventsToPlantEvents(nestEvents);

    return buildDailyReport(legacyShape);
  }, [store, trimmedPlantId, trimmedDate, ui?.isLoaded, ui?.isLoading]);

  return {
    data: report,
    isLoading: ui?.isLoading ?? false,
    isLoaded: ui?.isLoaded ?? false,
    error: ui?.error ?? null,
    refetch: () =>
      trimmedPlantId && trimmedDate
        ? store.fetchPlantNestEventsDay({
            plantId: trimmedPlantId,
            dateKey: trimmedDate,
            networkOnly: true,
          })
        : Promise.resolve(undefined),
  };
};
