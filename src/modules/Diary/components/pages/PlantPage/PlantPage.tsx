import React, { useEffect } from "react";

import { useParams } from "react-router-dom";

import { Flex, Divider, Skeleton } from "antd";

import { useAppRouter } from "@/core/hooks";
import { PlantStatistics } from "@/modules/Diary/components/organisms/PlantStatistics";
import { usePlant } from "@/modules/Diary/hooks";
import { NotesList } from "@/modules/Diary/Notes/components";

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
