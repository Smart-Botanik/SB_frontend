import React from "react";

import { EditOutlined, PlusOutlined } from "@ant-design/icons";
import { UxPlantBatchReadCard } from "@growing/ui";
import { Button, Flex, Space, Typography } from "antd";
import dayjs from "dayjs";
import { useNavigate } from "react-router-dom";

import { useCleanDiariesQuery, useCleanPlantGroupsQuery } from "@/core/api";
import { routes } from "@/core/routing/routes";

import {
  CreateBatchModal,
  type CreateBatchModalEditingBatch,
} from "@/modules/Plants/components/CreateBatchModal";
import { mapPlantToBatchReadRow } from "@/modules/Plants/utils/plantBatchRead";

export const PlantBatchesPage: React.FC = () => {
  const navigate = useNavigate();
  const { data: batches = [], isLoading } = useCleanPlantGroupsQuery({});
  const { data: diaries = [] } = useCleanDiariesQuery({});
  const [batchModalOpen, setBatchModalOpen] = React.useState(false);
  const [editingBatch, setEditingBatch] = React.useState<CreateBatchModalEditingBatch | null>(null);
  const [batchModalFocus, setBatchModalFocus] = React.useState<{
    newGroup?: boolean;
    plantId?: string;
  }>({});

  const toEditingBatch = (b: (typeof batches)[number]): CreateBatchModalEditingBatch => ({
    id: b.id,
    name: b.name,
    diaryId: b.diaryId,
    plants: (b.plants ?? []).map(p => ({
      id: p.id,
      name: p.name,
      createdAt: p.createdAt,
      current: p.current ?? undefined,
    })),
  });

  const openCreateModal = () => {
    setEditingBatch(null);
    setBatchModalFocus({});
    setBatchModalOpen(true);
  };

  const openEditModal = (b: (typeof batches)[number]) => {
    setEditingBatch(toEditingBatch(b));
    setBatchModalFocus({});
    setBatchModalOpen(true);
  };

  const openAddGroupModal = (b: (typeof batches)[number]) => {
    setEditingBatch(toEditingBatch(b));
    setBatchModalFocus({ newGroup: true });
    setBatchModalOpen(true);
  };

  const openEditPlantModal = (b: (typeof batches)[number], plantId: string) => {
    setEditingBatch(toEditingBatch(b));
    setBatchModalFocus({ plantId });
    setBatchModalOpen(true);
  };

  const closeBatchModal = () => {
    setBatchModalOpen(false);
    setEditingBatch(null);
    setBatchModalFocus({});
  };

  const diaryOptions = diaries.map(d => ({
    value: d.id,
    label: d.title?.trim() || `Дневник ${d.id.slice(0, 8)}…`,
  }));

  return (
    <div style={{ padding: 24 }}>
      <Flex justify="space-between" align="center" style={{ marginBottom: 16 }}>
        <Typography.Title level={4} style={{ margin: 0 }}>
          Партии растений
        </Typography.Title>
        <Button type="primary" icon={<PlusOutlined />} onClick={openCreateModal}>
          Новая партия
        </Button>
      </Flex>

      <Typography.Paragraph type="secondary" style={{ marginBottom: 16, fontSize: 14 }}>
        Партия объединяет растения с общими условиями. При массовом создании укажите партию, чтобы
        потом анализировать когорту целиком.
      </Typography.Paragraph>

      {isLoading ? (
        <Typography.Text>Загрузка...</Typography.Text>
      ) : batches.length === 0 ? (
        <Typography.Text type="secondary">Партий пока нет</Typography.Text>
      ) : (
        <Flex vertical gap={16}>
          {batches.map(b => (
            <UxPlantBatchReadCard
              key={b.id}
              batchName={b.name}
              batchCreatedAtIso={b.createdAt}
              formatDate={iso => dayjs(iso).format("DD.MM.YYYY HH:mm")}
              plants={(b.plants ?? []).map(p =>
                mapPlantToBatchReadRow({
                  id: p.id,
                  name: p.name,
                  createdAt: p.createdAt,
                  current: p.current ?? undefined,
                })
              )}
              labels={{
                batchCreatedPrefix: "Создана",
                plantsInBatch: n =>
                  n === 0
                    ? "Нет растений"
                    : `${n} ${n === 1 ? "растение" : n < 5 ? "растения" : "растений"}`,
                emptyPlants: "В этой партии пока нет растений.",
                colName: "Имя и метка",
                colQuantity: "Кол-во",
                colProduct: "Продукт",
                colPeriod: "Период",
                periodNotSelected: "Не выбран",
                colCreated: "Создано",
                rowEditPlant: "Редактировать группу",
              }}
              onEditPlantRow={plantId => openEditPlantModal(b, plantId)}
              headerActions={
                <Space size={8} wrap>
                  <Button
                    color="green"
                    variant="solid"
                    size="small"
                    icon={<PlusOutlined />}
                    onClick={() => openAddGroupModal(b)}
                  >
                    Добавить
                  </Button>
                  <Button
                    color="blue"
                    variant="solid"
                    size="small"
                    icon={<EditOutlined />}
                    onClick={() => openEditModal(b)}
                  >
                    Редактировать
                  </Button>
                </Space>
              }
            />
          ))}
        </Flex>
      )}

      <CreateBatchModal
        open={batchModalOpen}
        onClose={closeBatchModal}
        mode={editingBatch ? "edit" : "create"}
        editingBatch={editingBatch}
        title={editingBatch ? "Редактирование партии" : "Новая партия"}
        diaryOptions={diaryOptions}
        focusNewGroupOnOpen={!!batchModalFocus.newGroup}
        initialEditorSourcePlantId={batchModalFocus.plantId ?? null}
        onMutationSuccess={() => navigate(routes.plantBatches(), { replace: true })}
      />
    </div>
  );
};
