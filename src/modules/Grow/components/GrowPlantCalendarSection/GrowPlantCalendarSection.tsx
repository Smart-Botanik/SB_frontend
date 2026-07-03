import { useState } from "react";

import { observer } from "mobx-react-lite";

import dayjs, { type Dayjs } from "dayjs";

import type { EPeriod } from "@/core/enums";
import { usePlantEventsCalendar } from "@/core/hooks";
import { useRootMstStore } from "@/core/store-mst/provider";
import { PlantCalendar } from "@/modules/Plants/components/PlantCalendar";

export type GrowPlantCalendarSectionProps = {
  plantId: string;
  startedAt?: string;
  period?: EPeriod;
};

export const GrowPlantCalendarSection = observer(function GrowPlantCalendarSection({
  plantId,
  startedAt,
  period,
}: GrowPlantCalendarSectionProps) {
  const store = useRootMstStore();
  const [currentMonth, setCurrentMonth] = useState(() => dayjs());

  const { events, isLoading } = usePlantEventsCalendar(plantId, currentMonth.toDate());

  const handleAddEventClick = (_date: Dayjs) => {
    store.uiModals.openCreateObservation(plantId);
  };

  const handlePanelChange = (date: Dayjs) => {
    setCurrentMonth(date);
  };

  return (
    <PlantCalendar
      events={events}
      isLoading={isLoading}
      currentMonth={currentMonth}
      startedAt={startedAt}
      period={period}
      onDateClick={() => undefined}
      onAddEventClick={handleAddEventClick}
      onPanelChange={handlePanelChange}
    />
  );
});
