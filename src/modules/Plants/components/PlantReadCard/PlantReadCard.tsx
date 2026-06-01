import React, { useMemo } from "react";

import { Avatar, Button, Card, Collapse, Descriptions, Flex, Tag, Typography } from "antd";

import { buildPlantCurrentRows } from "@/core/utils/plantCurrentDisplay";
import { NestPlantEventsMvpPanel } from "@/modules/Plants/components/NestPlantEventsMvp";

export type PlantReadCardPlant = {
  id: string;
  title?: string;
  name?: string;
  description?: string;
  createdAt?: string;
  diaryId?: string;
  product?: { name?: string; avatar?: { url?: string } };
  batch?: { title?: string; name?: string };
  current_location?: { name: string };
  current?: Record<string, unknown>;
};

export type PlantReadCardProps = {
  plant: PlantReadCardPlant;
  onOpenPage?: (plantId: string) => void;
  showEventsPanel?: boolean;
};

const getPlantName = (plant: PlantReadCardPlant): string =>
  plant.title?.trim() ||
  plant.name?.trim() ||
  (typeof plant.current?.name === "string" ? plant.current.name : "") ||
  plant.product?.name?.trim() ||
  "Растение";

export const PlantReadCard: React.FC<PlantReadCardProps> = ({
  plant,
  onOpenPage,
  showEventsPanel = true,
}) => {
  const name = getPlantName(plant);
  const currentRows = useMemo(() => buildPlantCurrentRows(plant.current), [plant.current]);

  const description =
    (typeof plant.current?.notes === "string" && plant.current.notes.trim()) ||
    (typeof plant.current?.description === "string" && plant.current.description.trim()) ||
    plant.description?.trim() ||
    "";

  return (
    <Card styles={{ body: { padding: "16px 20px" } }} style={{ width: "100%" }}>
      <Flex align="start" gap={16} wrap="wrap">
        <Avatar size={64} src={plant.product?.avatar?.url}>
          {name[0]?.toUpperCase() ?? "P"}
        </Avatar>

        <Flex vertical style={{ flex: 1, minWidth: 240 }} gap={8}>
          <Flex justify="space-between" align="start" gap={12} wrap="wrap">
            <div>
              <Typography.Title level={5} style={{ margin: 0 }}>
                {name}
              </Typography.Title>
              <Typography.Text type="secondary">ID: {plant.id}</Typography.Text>
              {plant.createdAt ? (
                <div>
                  <Typography.Text type="secondary" style={{ fontSize: 12 }}>
                    Создано: {new Date(plant.createdAt).toLocaleString("ru-RU")}
                  </Typography.Text>
                </div>
              ) : null}
            </div>
            {onOpenPage ? (
              <Button size="small" type="primary" ghost onClick={() => onOpenPage(plant.id)}>
                Открыть страницу
              </Button>
            ) : null}
          </Flex>

          {description ? (
            <Typography.Paragraph type="secondary" style={{ marginBottom: 0 }}>
              {description}
            </Typography.Paragraph>
          ) : null}

          <Flex gap={8} wrap="wrap">
            {plant.batch ? (
              <Tag>Группа: {plant.batch.title ?? plant.batch.name ?? "—"}</Tag>
            ) : null}
            {plant.current_location ? (
              <Tag color="blue">Место: {plant.current_location.name}</Tag>
            ) : null}
            {plant.diaryId ? <Tag>Дневник: {plant.diaryId}</Tag> : null}
          </Flex>
        </Flex>
      </Flex>

      <Descriptions
        bordered
        size="small"
        column={{ xs: 1, sm: 2, md: 3 }}
        style={{ marginTop: 16 }}
        title="Текущее состояние (Plant.current)"
      >
        {currentRows.length > 0 ? (
          currentRows.map(row => (
            <Descriptions.Item key={row.key} label={row.label}>
              {row.value}
            </Descriptions.Item>
          ))
        ) : (
          <Descriptions.Item label="Состояние">
            <Typography.Text type="secondary">
              Нет проекции — создайте растение с событием `common.plant.created`
            </Typography.Text>
          </Descriptions.Item>
        )}
      </Descriptions>

      {showEventsPanel ? (
        <Collapse
          style={{ marginTop: 16 }}
          items={[
            {
              key: "events",
              label: "История событий",
              children: <NestPlantEventsMvpPanel nestPlantId={plant.id} />,
            },
          ]}
        />
      ) : null}
    </Card>
  );
};
