import React, { useMemo, useState } from "react";

import { Calendar } from "antd";
import type { Dayjs } from "dayjs";
import dayjs from "dayjs";

import { CloudOutlined, FileTextOutlined } from "@ant-design/icons";

import { CreatePlantEventModal } from "./CreatePlantEventModal";
import { E_TRAINING_LABELS } from "./constants";

import { useReadPlantEventsQuery } from "@/core/api";
import { ETrainingType } from "@/core/enums";
import type { IPlantEvent, EPlantEventType, ITrainingComponent } from "@/interfaces";

import styles from "./PlantCalendar.module.scss";

interface PlantCalendarProps {
  plantId: string;
}

const EventIcon: React.FC<{ type: EPlantEventType }> = ({ type }) => {
  if (type === "watering")
    return <CloudOutlined className={styles.eventIcon} title="Полив" />;
  if (type === "note") return <FileTextOutlined className={styles.eventIcon} title="Заметка" />;
  return null;
};

export const PlantCalendar: React.FC<PlantCalendarProps> = ({ plantId }) => {
  const [currentMonth, setCurrentMonth] = useState(() => dayjs());
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedDate, setSelectedDate] = useState<Dayjs>(dayjs());

  const { data: events = [], isLoading } = useReadPlantEventsQuery({
    plantId,
    month: currentMonth.toDate(),
  });

  const eventsByDate = useMemo(() => {
    const map = new Map<string, IPlantEvent[]>();
    for (const ev of events) {
      const key = dayjs(ev.eventDate).format("YYYY-MM-DD");
      const list = map.get(key) ?? [];
      list.push(ev);
      map.set(key, list);
    }
    return map;
  }, [events]);

  const handleSelect = (date: Dayjs) => {
    setSelectedDate(date);
    setModalOpen(true);
  };

  const handlePanelChange = (date: Dayjs) => {
    setCurrentMonth(date);
  };

  const cellRender = (current: Dayjs) => {
    const key = current.format("YYYY-MM-DD");
    const dayEvents = eventsByDate.get(key) ?? [];

    if (dayEvents.length === 0) return null;

    return (
      <ul className={styles.cellEvents}>
        {dayEvents.map(ev => (
          <li key={ev.documentId} className={styles.eventItem}>
            {ev.type === "watering" && <EventIcon type="watering" />}
            {ev.type === "note" && <EventIcon type="note" />}
            {ev.type === "training" && (
              <span className={styles.trainingLabel}>
                {E_TRAINING_LABELS[(ev.payload as ITrainingComponent)?.technique ?? ETrainingType.LST]}
              </span>
            )}
            {ev.type === "environment" && (
              <span className={styles.envLabel}>Среда</span>
            )}
          </li>
        ))}
      </ul>
    );
  };

  return (
    <div className={styles.calendarWrapper}>
      {isLoading ? (
        <div style={{ padding: 24, textAlign: "center" }}>Загрузка...</div>
      ) : (
        <Calendar
          value={currentMonth}
          onSelect={handleSelect}
          onPanelChange={handlePanelChange}
          cellRender={cellRender}
        />
      )}
      <CreatePlantEventModal
        open={modalOpen}
        plantId={plantId}
        defaultDate={selectedDate}
        onClose={() => setModalOpen(false)}
        onSuccess={() => setModalOpen(false)}
      />
    </div>
  );
};
