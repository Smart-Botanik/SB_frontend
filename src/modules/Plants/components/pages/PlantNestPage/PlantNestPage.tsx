import React from "react";

import { observer } from "mobx-react-lite";
import { Button, Flex } from "antd";
import { useNavigate, useParams } from "react-router-dom";

import { usePlants } from "@/core/hooks";
import { routes } from "@/core/routing/routes";
import { PlantEventsView } from "@/modules/Plants/components/PlantEventsView";
import { PlantReadCard } from "@/modules/Plants/components/PlantReadCard";

export const PlantNestPage: React.FC = observer(function PlantNestPage() {
  const { plantId } = useParams<{ plantId: string }>();
  const navigate = useNavigate();
  const { plants, isLoading } = usePlants();

  if (!plantId) {
    return null;
  }

  const plant = plants.find(p => p.id === plantId);

  return (
    <Flex vertical gap={24} style={{ padding: 24 }}>
      <Button onClick={() => navigate(routes.plants())}>Назад к списку растений</Button>

      {isLoading && !plant ? (
        <span>Загрузка…</span>
      ) : (
        <PlantReadCard plant={plant ?? { id: plantId, title: plantId }} showEventsPanel={false} />
      )}

      {plant?.diaryId ? (
        <PlantEventsView diaryId={plant.diaryId} plantId={plantId} />
      ) : (
        <PlantEventsView diaryId="" plantId={plantId} />
      )}
    </Flex>
  );
});
