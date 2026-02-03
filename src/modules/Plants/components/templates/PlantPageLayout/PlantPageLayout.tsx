import React, { useEffect } from "react";

import { Outlet, useParams } from "react-router-dom";

import { Divider, Flex, Skeleton } from "antd";

import { useAppRouter, usePlant } from "@/core/hooks";
import { PlantStatistics } from "@/modules/Plants/components/organisms/PlantStatistics";

export const PlantPageLayout: React.FC = () => {
  const { diaryId, plantId } = useParams();
  const { plant, isLoading } = usePlant();
  const { goToDiaryPage } = useAppRouter();

  useEffect(() => {
    if (!plantId && diaryId) {
      goToDiaryPage(diaryId);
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
    <Flex vertical>
      <PlantStatistics plant={plant} />
      <Divider />
      <Outlet />
    </Flex>
  );
};
