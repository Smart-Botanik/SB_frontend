import React, { useRef, useState } from "react";

import type { Dayjs } from "dayjs";
import dayjs from "dayjs";

import { CreatePlantEventModalContainer } from "@/modules/Plants/components/CreatePlantEventModal";
import { PlantCalendar } from "@/modules/Plants/components/PlantCalendar";

import { useReadPlantEventsQuery } from "@/core/api";

interface PlantCalendarContainerProps {
  plantId: string;
}

export const PlantCalendarContainer: React.FC<PlantCalendarContainerProps> = ({
  plantId,
}) => {
  const [currentMonth, setCurrentMonth] = useState(() => dayjs());
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedDate, setSelectedDate] = useState<Dayjs>(dayjs());
  const skipNextSelectRef = useRef(false);

  const { data: events = [], isLoading } = useReadPlantEventsQuery({
    plantId,
    month: currentMonth.toDate(),
  });

  const handleCellSelect = (date: Dayjs) => {
    if (skipNextSelectRef.current) {
      skipNextSelectRef.current = false;
      return;
    }
    setSelectedDate(date);
    setModalOpen(true);
  };

  const handlePanelChange = (date: Dayjs) => {
    skipNextSelectRef.current = true;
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
        onCellSelect={handleCellSelect}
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
