import { useMemo } from "react";

import { eventTimestampInMonth } from "@growing/mst-models";

import { plantEventsMonthKey } from "@/core/utils/nestEventMappingUtils";

import { useCultivationUnitEvents } from "./useCultivationUnitEvents";

/** Cultivation unit events filtered for a calendar month. Wrap in `observer()`. */
export const useCultivationUnitEventsCalendar = (cultivationUnitId: string, month: Date) => {
  const monthKey = plantEventsMonthKey(month);
  const { events: allEvents, isLoading, error, refetch } = useCultivationUnitEvents(cultivationUnitId);

  const events = useMemo(
    () => allEvents.filter(event => eventTimestampInMonth(event.timestamp, monthKey)),
    [allEvents, monthKey],
  );

  return {
    events,
    isLoading,
    error,
    refetch,
  };
};
