import { observer } from "mobx-react-lite";
import React from "react";

import { EditOutlined, PlusOutlined } from "@ant-design/icons";
import { UxPlantBatchReadCard } from "@growing/ui";
import { Button, Flex, Space, Typography } from "antd";
import dayjs from "dayjs";

import { useDiaryPickerOptions, usePlantGroups } from "@/core/hooks";
import {
  AddPlantsToGroupModal,
  type AddPlantsToGroupEditingGroup,
} from "@/modules/Plants/components/AddPlantsToGroupModal";
import { mapPlantToGroupReadRow } from "@/modules/Plants/utils/plantGroupRead";

export const PlantGroupsTab: React.FC = observer(() => {
  const { plantGroups, isLoading } = usePlantGroups();
  const { options: diaryOptions } = useDiaryPickerOptions();
  const [groupModalOpen, setGroupModalOpen] = React.useState(false);
  const [editingGroup, setEditingGroup] = React.useState<AddPlantsToGroupEditingGroup | null>(null);
  const [groupModalTitle, setGroupModalTitle] = React.useState<string | undefined>();
  const [groupModalFocus, setGroupModalFocus] = React.useState<{
    newPlant?: boolean;
    plantId?: string;
  }>({});

  const toEditingGroup = (group: (typeof plantGroups)[number]): AddPlantsToGroupEditingGroup => ({
    id: group.id,
    name: group.name ?? "",
    diaryId: group.diaryId,
    plants: (group.plants ?? []).map(p => ({
      id: p.id,
      name: p.name ?? "",
      createdAt: String(p.createdAt),
      current: p.current ?? undefined,
    })),
  });

  const openCreateModal = () => {
    setEditingGroup(null);
    setGroupModalTitle("Новая группа");
    setGroupModalFocus({});
    setGroupModalOpen(true);
  };

  const openEditModal = (group: (typeof plantGroups)[number]) => {
    setEditingGroup(toEditingGroup(group));
    setGroupModalTitle("Редактирование группы");
    setGroupModalFocus({});
    setGroupModalOpen(true);
  };

  const openAddPlantModal = (group: (typeof plantGroups)[number]) => {
    setEditingGroup(toEditingGroup(group));
    setGroupModalTitle("Добавить растение");
    setGroupModalFocus({ newPlant: true });
    setGroupModalOpen(true);
  };

  const openEditPlantModal = (group: (typeof plantGroups)[number], plantId: string) => {
    setEditingGroup(toEditingGroup(group));
    setGroupModalTitle("Добавить растение");
    setGroupModalFocus({ plantId });
    setGroupModalOpen(true);
  };

  const closeGroupModal = () => {
    setGroupModalOpen(false);
    setEditingGroup(null);
    setGroupModalTitle(undefined);
    setGroupModalFocus({});
  };

  return (
    <>
      <Flex vertical gap={16}>
        <Flex justify="space-between" align="center" wrap="wrap" gap={12}>
          <Typography.Paragraph type="secondary" style={{ marginBottom: 0, fontSize: 14 }}>
            Группа объединяет растения с общими условиями. Каждое растение — отдельная запись.
          </Typography.Paragraph>
          <Button type="primary" icon={<PlusOutlined />} onClick={openCreateModal}>
            Новая группа
          </Button>
        </Flex>

        {isLoading ? (
          <Typography.Text>Загрузка...</Typography.Text>
        ) : plantGroups.length === 0 ? (
          <Typography.Text type="secondary">Групп пока нет</Typography.Text>
        ) : (
          <Flex vertical gap={16}>
            {plantGroups.map(group => (
              <UxPlantBatchReadCard
                key={group.id}
                batchName={group.name ?? ""}
                batchCreatedAtIso={String(group.createdAt)}
                formatDate={iso => dayjs(iso).format("DD.MM.YYYY HH:mm")}
                plants={(group.plants ?? []).map(p =>
                  mapPlantToGroupReadRow({
                    id: p.id,
                    name: p.name ?? "",
                    createdAt: String(p.createdAt),
                    current: p.current ?? undefined,
                  }),
                )}
                labels={{
                  batchCreatedPrefix: "Создана",
                  plantsInBatch: n =>
                    n === 0
                      ? "Нет растений"
                      : `${n} ${n === 1 ? "растение" : n < 5 ? "растения" : "растений"}`,
                  emptyPlants: "В этой группе пока нет растений.",
                  colName: "Имя и метка",
                  colProduct: "Продукт",
                  colPeriod: "Период",
                  periodNotSelected: "Не выбран",
                  colCreated: "Создано",
                  rowEditPlant: "Редактировать",
                }}
                onEditPlantRow={plantId => openEditPlantModal(group, plantId)}
                headerActions={
                  <Space size={8} wrap>
                    <Button
                      color="green"
                      variant="solid"
                      size="small"
                      icon={<PlusOutlined />}
                      onClick={() => openAddPlantModal(group)}
                    >
                      Добавить растение
                    </Button>
                    <Button
                      color="blue"
                      variant="solid"
                      size="small"
                      icon={<EditOutlined />}
                      onClick={() => openEditModal(group)}
                    >
                      Редактировать
                    </Button>
                  </Space>
                }
              />
            ))}
          </Flex>
        )}
      </Flex>

      <AddPlantsToGroupModal
        open={groupModalOpen}
        onClose={closeGroupModal}
        mode={editingGroup ? "edit" : "create"}
        editingGroup={editingGroup}
        title={groupModalTitle}
        diaryOptions={diaryOptions}
        focusNewPlantOnOpen={!!groupModalFocus.newPlant}
        initialEditorSourcePlantId={groupModalFocus.plantId ?? null}
      />
    </>
  );
});
