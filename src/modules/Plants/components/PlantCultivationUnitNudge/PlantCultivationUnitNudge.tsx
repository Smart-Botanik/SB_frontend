import { observer } from "mobx-react-lite";
import React, { useState } from "react";

import { useNavigate } from "react-router-dom";

import { Alert, Button, Flex, Modal, Select } from "antd";

import { useCultivationUnits, usePlant } from "@/core/hooks";
import { useRootMstStore } from "@/core/store-mst/provider";
import { routes } from "@/core/routing/routes";

export const PlantCultivationUnitNudge: React.FC = observer(() => {
  const { plant, plantId } = usePlant();
  const store = useRootMstStore();
  const navigate = useNavigate();
  const { cultivationUnits, refetch } = useCultivationUnits();
  const [pickerOpen, setPickerOpen] = useState(false);
  const [selectedUnitId, setSelectedUnitId] = useState<string>();
  const [saving, setSaving] = useState(false);

  if (!plantId || !plant) return null;
  if (plant.cultivationUnitId || plant.cultivationUnitNudgeDismissed) return null;

  const dismiss = async () => {
    setSaving(true);
    try {
      await store.updatePlant(plantId, { cultivationUnitNudgeDismissed: true });
      await store.fetchPlant(plantId);
    } finally {
      setSaving(false);
    }
  };

  const assignUnit = async () => {
    if (!selectedUnitId) return;
    setSaving(true);
    try {
      await store.updatePlant(plantId, { cultivationUnitId: selectedUnitId });
      await store.fetchPlant(plantId);
      setPickerOpen(false);
    } finally {
      setSaving(false);
    }
  };

  return (
    <>
      <Alert
        type="info"
        showIcon
        message="Укажите окружение для растения"
        description="Это необязательно, но поможет связать растение со средой выращивания."
        action={
          <Flex gap={8} wrap>
            <Button
              size="small"
              type="primary"
              loading={saving}
              onClick={() => {
                void refetch();
                setPickerOpen(true);
              }}
            >
              Выбрать
            </Button>
            <Button size="small" loading={saving} onClick={() => void dismiss()}>
              Скрыть
            </Button>
          </Flex>
        }
      />

      <Modal
        title="Выберите окружение"
        open={pickerOpen}
        onCancel={() => setPickerOpen(false)}
        footer={[
          <Button key="create" onClick={() => navigate(routes.cultivationUnitCreate())}>
            Создать новое
          </Button>,
          <Button key="cancel" onClick={() => setPickerOpen(false)}>
            Отмена
          </Button>,
          <Button
            key="ok"
            type="primary"
            loading={saving}
            disabled={!selectedUnitId}
            onClick={() => void assignUnit()}
          >
            Привязать
          </Button>,
        ]}
      >
        <Select
          showSearch
          optionFilterProp="label"
          placeholder="Окружение"
          style={{ width: "100%" }}
          value={selectedUnitId}
          onChange={setSelectedUnitId}
          options={cultivationUnits.map(u => ({ value: u.id, label: u.name }))}
        />
      </Modal>
    </>
  );
});
