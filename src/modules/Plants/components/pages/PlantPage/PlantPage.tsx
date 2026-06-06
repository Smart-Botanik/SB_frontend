import React from "react";

import { useParams } from "react-router-dom";

import { Flex } from "antd";

import { PlantCultivationUnitNudge } from "@/modules/Plants/components/PlantCultivationUnitNudge";
import { PlantEventsView } from "@/modules/Plants/components/PlantEventsView";

export const PlantPage: React.FC = () => {
  const { diaryId, plantId } = useParams();

  if (!plantId || !diaryId) {
    return null;
  }

  return (
    <Flex vertical gap={24}>
      <PlantCultivationUnitNudge />
      <PlantEventsView diaryId={diaryId} plantId={plantId} />
    </Flex>
  );
};
