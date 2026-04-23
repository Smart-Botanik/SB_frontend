import React from "react";

import { useNavigate } from "react-router-dom";

import { PlusOutlined } from "@ant-design/icons";
import { Avatar, Button, Card, Collapse, Flex, Typography } from "antd";

import { useCleanDiariesQuery, useReadPlantsQuery } from "@/core/api";
import { routes } from "@/core/routing/routes";
import { NestPlantEventsMvpPanel } from "@/modules/Plants/components/NestPlantEventsMvp";

import { CreateBatchModal } from "@/modules/Plants/components/CreateBatchModal";

type TPlantListItem = {
  id: string;
  title?: string;
  name?: string;
  description?: string;
  product?: { name?: string; avatar?: { url?: string } };
  batch?: { title?: string; name?: string };
  current_location?: { name: string };
  diaryId?: string;
  current?: Record<string, unknown>;
};

const isRecord = (value: unknown): value is Record<string, unknown> =>
  typeof value === "object" && value !== null && !Array.isArray(value);

const extractCurrentInfo = (
  current: Record<string, unknown> | undefined
): Array<{ label: string; value: string }> => {
  if (!current) return [];
  const out: Array<{ label: string; value: string }> = [];
  const period = current.period;
  const potSize = current.potSize;
  const potType = current.potType;
  const state = current.state;

  if (typeof period === "string" && period) {
    out.push({ label: "Период", value: period });
  }
  if (typeof potType === "string" && potType) {
    out.push({ label: "Горшок", value: potType });
  }
  if (typeof potSize === "number" || typeof potSize === "string") {
    out.push({ label: "Объём", value: String(potSize) });
  }
  if (isRecord(state)) {
    const size = state.size;
    if (typeof size === "number" || typeof size === "string") {
      out.push({ label: "Размер", value: String(size) });
    }
  }

  return out;
};

const getPlantDescription = (plant: TPlantListItem): string => {
  const current = plant.current;
  if (current && typeof current.description === "string" && current.description.trim()) {
    return current.description.trim();
  }
  if (current && typeof current.notes === "string" && current.notes.trim()) {
    return current.notes.trim();
  }
  if (typeof plant.description === "string" && plant.description.trim()) {
    return plant.description.trim();
  }
  return "Описание пока не заполнено";
};

const getPlantName = (plant: TPlantListItem): string =>
  plant.title?.trim() || plant.name?.trim() || plant.product?.name?.trim() || "Растение";

const PlantCard: React.FC<{ plant: TPlantListItem; onOpenPublicPage: (id: string) => void }> = ({
  plant,
  onOpenPublicPage,
}) => {
  const name = getPlantName(plant);
  const description = getPlantDescription(plant);
  const identifier = plant.id;
  const currentInfo = extractCurrentInfo(plant.current);

  return (
    <Card bodyStyle={{ padding: "16px" }} style={{ width: "100%" }}>
      <Flex align="start" gap={14}>
        <Avatar size={56} src={plant.product?.avatar?.url}>
          {name[0]?.toUpperCase() ?? "P"}
        </Avatar>
        <Flex vertical style={{ flex: 1 }} gap={8}>
          <Flex justify="space-between" align="start" gap={12}>
            <div>
              <Typography.Text strong style={{ fontSize: 16 }}>
                {name}
              </Typography.Text>
              <div>
                <Typography.Text type="secondary">ID: {identifier}</Typography.Text>
              </div>
            </div>
            <Button size="small" onClick={() => onOpenPublicPage(plant.id)}>
              Открыть страницу
            </Button>
          </Flex>

          <Typography.Paragraph type="secondary" style={{ marginBottom: 0 }}>
            {description}
          </Typography.Paragraph>

          {plant.batch ? (
            <Typography.Text type="secondary">
              Партия: {plant.batch.title ?? plant.batch.name ?? "—"}
            </Typography.Text>
          ) : null}
          {plant.current_location ? (
            <Typography.Text type="secondary">Место: {plant.current_location.name}</Typography.Text>
          ) : null}
          {currentInfo.length > 0 ? (
            <Flex wrap gap={8}>
              {currentInfo.map(info => (
                <Typography.Text key={info.label} type="secondary">
                  {info.label}: {info.value}
                </Typography.Text>
              ))}
            </Flex>
          ) : (
            <Typography.Text type="secondary">
              Статистика (potSize / potType) пока отсутствует
            </Typography.Text>
          )}
        </Flex>
      </Flex>

      <Collapse
        style={{ marginTop: 12 }}
        items={[
          {
            key: "events",
            label: "История событий и тест добавления события",
            children: <NestPlantEventsMvpPanel nestPlantId={plant.id} />,
          },
        ]}
      />
    </Card>
  );
};

export const PlantsPage: React.FC = () => {
  const navigate = useNavigate();
  const [isCreateOpen, setIsCreateOpen] = React.useState(false);
  const { data: plants = [], isLoading } = useReadPlantsQuery();
  const { data: diaries = [] } = useCleanDiariesQuery({});

  const diaryOptions = diaries.map(d => ({
    value: d.id,
    label: d.title?.trim() || `Дневник ${d.id.slice(0, 8)}…`,
  }));

  const openCreateModal = () => setIsCreateOpen(true);
  const closeCreateModal = () => setIsCreateOpen(false);

  return (
    <div style={{ padding: 24 }}>
      <Flex justify="space-between" align="center" style={{ marginBottom: 16 }}>
        <Typography.Title level={4} style={{ margin: 0 }}>
          Растения
        </Typography.Title>
        <Button type="primary" icon={<PlusOutlined />} onClick={openCreateModal}>
          Новая партия
        </Button>
      </Flex>

      {isLoading ? (
        <Typography.Text>Загрузка...</Typography.Text>
      ) : plants.length === 0 ? (
        <Typography.Text type="secondary">Растения не найдены</Typography.Text>
      ) : (
        <Flex vertical gap={18}>
          {(plants as TPlantListItem[]).map(plant => {
            return (
              <PlantCard
                key={plant.id}
                plant={plant}
                onOpenPublicPage={(id: string) => navigate(routes.plantPublic(id))}
              />
            );
          })}
        </Flex>
      )}

      <CreateBatchModal
        open={isCreateOpen}
        onClose={closeCreateModal}
        mode="create"
        diaryOptions={diaryOptions}
        onMutationSuccess={() => navigate(routes.plantBatches(), { replace: true })}
      />
    </div>
  );
};
