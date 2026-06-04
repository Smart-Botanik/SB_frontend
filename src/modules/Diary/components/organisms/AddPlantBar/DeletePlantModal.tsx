import React, { useCallback } from "react";

import { useParams } from "react-router-dom";

import { Modal } from "antd";

import type { IPlant } from "@/interfaces";

import { useDeletePlant } from "@/core/hooks";

interface IDeletePlantModalProps {
  open: boolean;
  isLoading?: boolean;
  plant?: IPlant;

  onConfirm: () => void;
  onClose: () => void;
}

export const DeletePlantModal: React.FC<IDeletePlantModalProps> = ({
  open,
  plant,
  onConfirm,
  onClose,
}) => {
  const { diaryId } = useParams();
  const { deletePlant, isLoading, isError } = useDeletePlant();
  const plantName = plant?.title ? ` "${plant?.title}"` : `"${plant?.product?.name}"`;

  const handleConfirmDelete = useCallback(() => {
    if (plant && diaryId) {
      void deletePlant(plant.id)
        .then(() => {
          onConfirm();
        })
        .catch(() => {
          /* isError surfaced via hook */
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
      {isError && (
        <p style={{ color: "var(--ant-color-error)" }}>Не удалось удалить растение. Попробуйте снова.</p>
      )}
    </Modal>
  );
};
