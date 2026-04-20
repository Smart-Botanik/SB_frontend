import React from "react";

import { Tabs } from "antd";

import { useFeatureFlag } from "@/core/hooks";
import { NestPlantEventsMvpPanel } from "@/modules/Plants/components/NestPlantEventsMvp";
import { PlantTimeline } from "@/modules/Plants/components/PlantTimeline";
import { PlantCalendarContainer } from "@/modules/Plants/containers";

interface PlantEventsViewProps {
  diaryId: string;
  plantId: string;
}

export const PlantEventsView: React.FC<PlantEventsViewProps> = ({ diaryId, plantId }) => {
  const plantCalendarEnabled = useFeatureFlag("plantCalendar");
  const nestPlantEventsMvp = useFeatureFlag("nestPlantEventsMvp");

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
      children: <PlantTimeline diaryId={diaryId} plantId={plantId} />,
    },
    ...(nestPlantEventsMvp
      ? [
          {
            key: "nest-events-mvp",
            label: "Nest (MVP)",
            children: <NestPlantEventsMvpPanel nestPlantId={plantId} />,
          },
        ]
      : []),
  ];

  if (tabItems.length === 1) {
    return <div>{tabItems[0].children}</div>;
  }

  return <Tabs items={tabItems} />;
};
