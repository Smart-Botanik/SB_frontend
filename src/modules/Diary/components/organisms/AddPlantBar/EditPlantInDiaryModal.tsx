import React, { useCallback, useMemo, useState } from "react";

import { Modal, message } from "antd";

import type { ICreatePlantForm, IPlant, ITemporaryPlant } from "@/interfaces";

import { useRootMstStore } from "@/core/store-mst/provider";
import {
  mapPlantFormToMstUpdateInput,
  mapPlantModelToIPlant,
} from "@/core/utils/plantMappingUtils";
import { PlantForm as FullPlantForm } from "@/modules/Plants/forms/PlantForm/PlantForm";

interface EditPlantInDiaryModalProps {
  open: boolean;
  plant: IPlant | ITemporaryPlant | null;

  onClose: () => void;
  onUpdatedPlant: (plant: IPlant | ITemporaryPlant) => void;
}

export const EditPlantInDiaryModal: React.FC<EditPlantInDiaryModalProps> = ({
  open,
  plant,
  onClose,
  onUpdatedPlant,
}) => {
  const store = useRootMstStore();
  const [isSaving, setIsSaving] = useState(false);

  const initialValues = useMemo<ICreatePlantForm>(() => {
    return {
      title: plant?.title,
      description: plant?.description,
      startedAt: plant?.startedAt,
      potType: plant?.potType,
      potSize: plant?.potSize,
      period: plant?.period,
      periodDays: plant?.periodDays,
      product: plant?.product,
      current_location: plant?.current_location,
      light_cycle: plant?.light_cycle,
    };
  }, [plant]);

  const handleSubmit = useCallback(
    async (values: ICreatePlantForm) => {
      if (!plant) return;

      if ("_tempId" in plant) {
        const updated: ITemporaryPlant = {
          ...plant,
          ...values,
        };
        onUpdatedPlant(updated);
        onClose();
        return;
      }

      setIsSaving(true);

      try {
        await store.updatePlant(plant.id, mapPlantFormToMstUpdateInput(values, plant.diaryId));
        const updatedModel = store.plants.get(plant.id);
        message.success("Растение обновлено");
        onUpdatedPlant(updatedModel ? mapPlantModelToIPlant(updatedModel) : plant);
        onClose();
      } catch {
        message.error("Не удалось обновить растение");
      } finally {
        setIsSaving(false);
      }
    },
    [plant, onUpdatedPlant, onClose, store],
  );

  return (
    <Modal
      title="Редактирование растения"
      open={open}
      onCancel={onClose}
      footer={null}
      width={560}
      destroyOnClose
    >
      <FullPlantForm initialValues={initialValues} onSubmit={handleSubmit} isLoading={isSaving} />
    </Modal>
  );
};
