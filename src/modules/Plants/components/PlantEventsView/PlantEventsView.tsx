import React from "react";

import { Tabs } from "antd";

import { PlantCalendarContainer } from "@/modules/Plants/components/PlantCalendar";
import { useFeatureFlag } from "@/core/hooks";
import { PlantTimeline } from "@/modules/Plants/components/PlantTimeline";

interface PlantEventsViewProps {
  plantId: string;
}

export const PlantEventsView: React.FC<PlantEventsViewProps> = ({ plantId }) => {
  const plantCalendarEnabled = useFeatureFlag("plantCalendar");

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
      children: <PlantTimeline plantId={plantId} />,
    },
  ];

  if (tabItems.length === 1) {
    return <div>{tabItems[0].children}</div>;
  }

  return <Tabs items={tabItems} />;
};
