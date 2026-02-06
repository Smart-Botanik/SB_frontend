import React, { useCallback } from "react";

import { Modal } from "antd";
import { useDeleteDiaryRequests, useDeleteDiaryManager } from "@/modules/Diary/hooks";
import { useAppRouter } from "@/core/hooks";

interface IDeleteDiaryModalProps {
  open: boolean;
  diaryId: string;

  onClose: () => void;
}

export const DeleteDiaryModal: React.FC<IDeleteDiaryModalProps> = ({
  open,
  diaryId,

  onClose,
}) => {
  const { deleteDiary, isDeletingDiary } = useDeleteDiaryRequests();
  const { resetDeleteDiaryId } = useDeleteDiaryManager();
  const { goToDiariesPage } = useAppRouter();

  const handleConfirmDeleteDiary = useCallback(async () => {
    if (!diaryId) {
      return;
    }

    deleteDiary(diaryId).then(() => {
      resetDeleteDiaryId();
      goToDiariesPage();
    });
  }, [deleteDiary, diaryId, resetDeleteDiaryId, goToDiariesPage]);

  return (
    <Modal
      title="Подтвердите удаление"
      open={open}
      onOk={handleConfirmDeleteDiary}
      onCancel={onClose}
      confirmLoading={isDeletingDiary}
      okText="Удалить"
      cancelText="Отмена"
      okButtonProps={{ danger: true }}
    >
      <p>Вы уверены, что хотите удалить дневник? Это действие нельзя отменить.</p>
    </Modal>
  );
};
