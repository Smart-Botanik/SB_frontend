import React, { useState } from "react";

import { PlusOutlined } from "@ant-design/icons";
import { Button, Card, Flex, Segmented } from "antd";

import { useCultivationUnitEvents } from "@/core/hooks";

import { CreateCultivationUnitEventModal } from "./CreateCultivationUnitEventModal";
import { CultivationUnitEventsCalendar } from "./CultivationUnitEventsCalendar";
import { CultivationUnitEventsList } from "./CultivationUnitEventsList";

type EventsView = "list" | "calendar";

interface CultivationUnitEventsSectionProps {
  cultivationUnitId: string;
}

export const CultivationUnitEventsSection: React.FC<CultivationUnitEventsSectionProps> = ({
  cultivationUnitId,
}) => {
  const [view, setView] = useState<EventsView>("list");
  const [isCreateOpen, setIsCreateOpen] = useState(false);
  const { events, isLoading, refetch } = useCultivationUnitEvents(cultivationUnitId);

  return (
    <>
      <Card
        title="События"
        extra={
          <Flex gap={8} wrap>
            <Segmented
              value={view}
              onChange={value => setView(value as EventsView)}
              options={[
                { label: "Список", value: "list" },
                { label: "Календарь", value: "calendar" },
              ]}
            />
            <Button type="primary" icon={<PlusOutlined />} onClick={() => setIsCreateOpen(true)}>
              Добавить
            </Button>
          </Flex>
        }
      >
        {view === "list" ? (
          <CultivationUnitEventsList events={events} isLoading={isLoading} />
        ) : (
          <CultivationUnitEventsCalendar cultivationUnitId={cultivationUnitId} />
        )}
      </Card>

      <CreateCultivationUnitEventModal
        open={isCreateOpen}
        cultivationUnitId={cultivationUnitId}
        onClose={() => setIsCreateOpen(false)}
        onCreated={() => void refetch()}
      />
    </>
  );
};
