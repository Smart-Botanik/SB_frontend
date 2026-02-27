import React from "react";

import { useParams } from "react-router-dom";

import { Flex } from "antd";

import { useAppRouter } from "@/core/hooks";
import { PlantEventsView } from "@/modules/Plants/components/PlantEventsView";
import { NotesList } from "@/modules/Plants/Notes/components";

export const PlantPage: React.FC = () => {
  const { diaryId, plantId } = useParams();
  const { goToCreateNotePage } = useAppRouter();

  if (!plantId || !diaryId) {
    return null;
  }

  return (
    <Flex vertical gap={24}>
      <PlantEventsView diaryId={diaryId} plantId={plantId} />
    </Flex>
  );
};
