import React, { useCallback } from "react";

import { useParams } from "react-router-dom";

import { Modal } from "antd";

import type { IPlant } from "@/interfaces";

import { useDeletePlantMutation } from "@/core/api";

interface IDeletePlantModalProps {
  open: boolean;
  isLoading?: boolean;
  plant?: IPlant;

  onConfirm: () => void;
  onClose: () => void;
}

export const DeletePlantModal: React.FC<IDeletePlantModalProps> = ({
  open,
  //   isLoading = false,
  plant,
  onConfirm,
  onClose,
}) => {
  const { diaryId } = useParams();
  const [deletePlant, { isLoading, isError }] = useDeletePlantMutation();
  const plantName = plant?.title ? ` "${plant?.title}"` : `"${plant?.product?.name}"`;

  const handleConfirmDelete = useCallback(() => {
    if (plant && diaryId) {
      deletePlant({ diaryId, plantId: plant.id })
        .unwrap()
        .then(() => {
          onConfirm();
        });
    }
  }, [deletePlant, diaryId, onConfirm, plant]);

  return (
    <Modal
      title="Подтвердите удаление"
      open={open}
      onOk={handleConfirmDelete}
      onCancel={onClose}
      confirmLoading={isLoading}
      okText="Удалить"
      cancelText="Отмена"
      okButtonProps={{ danger: true }}
    >
      <p>Вы уверены, что хотите удалить растение{plantName}? Это действие нельзя отменить.</p>
    </Modal>
  );
};
