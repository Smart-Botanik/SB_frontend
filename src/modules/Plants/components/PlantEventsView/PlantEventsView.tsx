import React, { useState } from "react";

import { Button, Tabs } from "antd";
import dayjs from "dayjs";

import { useFeatureFlag } from "@/core/hooks";
import { CreatePlantEventModalContainer } from "@/modules/Plants/components/CreatePlantEventModal";
import { CreateNestPlantEventForm } from "@/modules/Plants/components/NestPlantEventsMvp/CreateNestPlantEventForm";
import { PlantTimeline } from "@/modules/Plants/components/PlantTimeline";
import { PlantCalendarContainer } from "@/modules/Plants/containers";

interface PlantEventsViewProps {
  diaryId: string;
  plantId: string;
}

export const PlantEventsView: React.FC<PlantEventsViewProps> = ({ diaryId, plantId }) => {
  const plantCalendarEnabled = useFeatureFlag("plantCalendar");
  const [createModalOpen, setCreateModalOpen] = useState(false);
  const [defaultEventDate, setDefaultEventDate] = useState(() => dayjs());
  const [timelineKey, setTimelineKey] = useState(0);

  const handleCreateSuccess = () => {
    setCreateModalOpen(false);
    setTimelineKey(k => k + 1);
  };

  const tabItems = [
    ...(plantCalendarEnabled
      ? [
          {
            key: "calendar",
            label: "Календарь",
            children: <PlantCalendarContainer plantId={plantId} />,
          },
        ]
      : []),
    {
      key: "timeline",
      label: "Лента событий",
      children: (
        <>
          <Button
            type="primary"
            data-testid="plant-add-event-btn"
            onClick={() => {
              setDefaultEventDate(dayjs());
              setCreateModalOpen(true);
            }}
            style={{ marginBottom: 16 }}
          >
            Добавить событие
          </Button>
          <CreatePlantEventModalContainer
            open={createModalOpen}
            plantId={plantId}
            defaultDate={defaultEventDate}
            onClose={() => setCreateModalOpen(false)}
            onSuccess={handleCreateSuccess}
          />
          <details style={{ marginBottom: 16 }}>
            <summary style={{ cursor: "pointer", marginBottom: 8 }}>
              Расширенный режим (actionPath + JSON)
            </summary>
            <CreateNestPlantEventForm nestPlantId={plantId} onCreated={handleCreateSuccess} />
          </details>
          <PlantTimeline key={timelineKey} diaryId={diaryId} plantId={plantId} />
        </>
      ),
    },
  ];

  if (tabItems.length === 1) {
    return <div>{tabItems[0].children}</div>;
  }

  return <Tabs items={tabItems} />;
};
