import React, { useEffect } from "react";

import { useParams } from "react-router-dom";

import { Flex, Divider, Skeleton } from "antd";

import { useAppRouter } from "@/core/hooks";
import { usePlant } from "@/core/hooks";
import { NotesList } from "@/modules/Plants/Notes/components";
import { PlantStatistics } from "@/modules/Plants/components/organisms/PlantStatistics";

export const PlantPage: React.FC = () => {
  const { diaryId, plantId } = useParams();
  const { plant, isLoading } = usePlant();
  const { goToCreateNotePage, goToDiaryPage } = useAppRouter();

  useEffect(() => {
    if (!plantId) {
      if (diaryId) {
        goToDiaryPage(diaryId);
      }
    }
  }, [plantId, diaryId, goToDiaryPage]);

  if (isLoading) {
    return (
      <Flex vertical gap={16}>
        <Skeleton active paragraph={{ rows: 3 }} />
        <Skeleton active paragraph={{ rows: 2 }} />
      </Flex>
    );
  }

  if (!plant) {
    return null;
  }

  return (
    <>
      <Flex vertical>
        <PlantStatistics plant={plant} />
        <Divider />
        <NotesList
          plantId={plantId}
          onAdd={() => {
            if (diaryId && plantId) {
              goToCreateNotePage(diaryId, plantId);
            }
          }}
        />
      </Flex>
    </>
  );
};
