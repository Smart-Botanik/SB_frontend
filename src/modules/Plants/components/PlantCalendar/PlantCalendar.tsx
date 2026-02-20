import React, { useMemo } from "react";

import { Calendar } from "antd";
import type { Dayjs } from "dayjs";
import dayjs from "dayjs";

import { CloudOutlined, FileTextOutlined } from "@ant-design/icons";

import { E_TRAINING_LABELS } from "./constants";

import { ETrainingType } from "@/core/enums";
import type { IPlantEvent, EPlantEventType, ITrainingComponent } from "@/interfaces";

import styles from "./PlantCalendar.module.scss";

interface PlantCalendarProps {
  events: IPlantEvent[];
  isLoading: boolean;
  currentMonth: Dayjs;
  onCellSelect: (date: Dayjs) => void;
  onPanelChange: (date: Dayjs) => void;
}

const EventIcon: React.FC<{ type: EPlantEventType }> = ({ type }) => {
  if (type === "watering")
    return <CloudOutlined className={styles.eventIcon} title="Полив" />;
  if (type === "note") return <FileTextOutlined className={styles.eventIcon} title="Заметка" />;
  return null;
};

export const PlantCalendar: React.FC<PlantCalendarProps> = ({
  events,
  isLoading,
  currentMonth,
  onCellSelect,
  onPanelChange,
}) => {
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
          onSelect={onCellSelect}
          onPanelChange={onPanelChange}
          cellRender={cellRender}
        />
      )}
    </div>
  );
};
