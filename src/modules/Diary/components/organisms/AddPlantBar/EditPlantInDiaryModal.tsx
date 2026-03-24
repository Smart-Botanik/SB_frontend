import React, { useCallback, useMemo } from "react";

import { Modal, message } from "antd";

import type { ICreatePlantForm, IPlant, ITemporaryPlant } from "@/interfaces";

import { useUpdatePlantMutation } from "@/core/api";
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
  const [updatePlant, { isLoading: isSaving }] = useUpdatePlantMutation();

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

      try {
        const updatedPlant = await updatePlant({
          documentId: plant.id,
          title: values.title,
          description: values.description,
          startedAt: values.startedAt,
          potType: values.potType,
          potSize: values.potSize,
          period: values.period,
          periodDays: values.periodDays,
          product: values.product?.id,
          current_location: values.current_location?.id,
          light_cycle: values.light_cycle,
        }).unwrap();

        message.success("Растение обновлено");
        onUpdatedPlant(updatedPlant);
        onClose();
      } catch (e) {
        message.error("Не удалось обновить растение");
      }
    },
    [plant, onUpdatedPlant, onClose, updatePlant]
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
