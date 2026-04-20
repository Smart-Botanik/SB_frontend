import React, { useState } from "react";

import { useParams } from "react-router-dom";

import dayjs from "dayjs";

import type { Dayjs } from "dayjs";

import { useReadPlantEventsQuery } from "@/core/api";
import { useAppRouter, usePlant } from "@/core/hooks";
import { CreatePlantEventModalContainer } from "@/modules/Plants/components/CreatePlantEventModal";
import { PlantCalendar } from "@/modules/Plants/components/PlantCalendar";


interface PlantCalendarContainerProps {
  plantId: string;
}

export const PlantCalendarContainer: React.FC<PlantCalendarContainerProps> = ({
  plantId,
}) => {
  const { diaryId } = useParams();
  const [currentMonth, setCurrentMonth] = useState(() => dayjs());
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedDate, setSelectedDate] = useState<Dayjs>(dayjs());

  const { plant } = usePlant();
  const { goToPlantDay } = useAppRouter();
  const { data: events = [], isLoading } = useReadPlantEventsQuery({
    plantId,
    month: currentMonth.toDate(),
  });

  const handleDateClick = (date: Dayjs) => {
    if (diaryId) {
      goToPlantDay(diaryId, plantId, date.format("YYYY-MM-DD"));
    }
  };

  const handleAddEventClick = (date: Dayjs) => {
    setSelectedDate(date);
    setModalOpen(true);
  };

  const handlePanelChange = (date: Dayjs) => {
    setCurrentMonth(date);
  };

  const handleModalClose = () => {
    setModalOpen(false);
  };

  const handleModalSuccess = () => {
    setModalOpen(false);
  };

  return (
    <>
      <PlantCalendar
        events={events}
        isLoading={isLoading}
        currentMonth={currentMonth}
        startedAt={plant?.startedAt}
        period={plant?.period}
        onDateClick={handleDateClick}
        onAddEventClick={handleAddEventClick}
        onPanelChange={handlePanelChange}
      />
      <CreatePlantEventModalContainer
        open={modalOpen}
        plantId={plantId}
        defaultDate={selectedDate}
        onClose={handleModalClose}
        onSuccess={handleModalSuccess}
      />
    </>
  );
};
