import React, { useCallback } from "react";

import { Modal } from "antd";

import { useAppRouter } from "@/core/hooks";
import { useDeletePlantManager, useDeletePlantRequests } from "@/modules/Plants/hooks";

interface IDeletePlantModalProps {
  open: boolean;
  diaryId: string;
  plantId: string;
  onClose: () => void;

}



export const DeletePlantModal: React.FC<IDeletePlantModalProps> = ({
  plantId = '',
  diaryId = '',

  open,
  onClose,
}) => {
  const { deletePlant, isDeletingPlant } = useDeletePlantRequests();
  const { resetDeletePlantId } = useDeletePlantManager();
  const { goToDiaryPage } = useAppRouter();

  const handleConfirmDeletePlant = useCallback(async () => {
    if (!plantId) {
      



      return;
    }

    deletePlant({ plantId, diaryId }).then(() => {
      resetDeletePlantId();
      goToDiaryPage(diaryId);

    })

  }, [deletePlant, plantId, diaryId, resetDeletePlantId, goToDiaryPage]);

  return (
    <Modal
      title="Подтвердите удаление"
      open={open}
      onOk={handleConfirmDeletePlant}
      onCancel={onClose}
      confirmLoading={isDeletingPlant}
      okText="Удалить"
      cancelText="Отмена"
      okButtonProps={{ danger: true }}
    >
      <p>Вы уверены, что хотите удалить растение? Это действие нельзя отменить.</p>
    </Modal>
  );
};
