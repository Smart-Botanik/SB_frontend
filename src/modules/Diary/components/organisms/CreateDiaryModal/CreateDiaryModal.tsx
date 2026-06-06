import React, { useCallback } from "react";

import { Modal } from "antd";

import { CreateDiaryForm } from "../CreateDiaryForm";

import { useAppRouter } from "@/core/hooks";

export type CreateDiaryModalProps = {
  open: boolean;
  onClose: () => void;
};

export const CreateDiaryModal: React.FC<CreateDiaryModalProps> = ({ open, onClose }) => {
  const { goToDiaryPage } = useAppRouter();

  const handleSuccess = useCallback(
    (diaryId: string) => {
      onClose();
      goToDiaryPage(diaryId);
    },
    [goToDiaryPage, onClose],
  );

  return (
    <Modal
      open={open}
      title="Новый дневник"
      onCancel={onClose}
      footer={null}
      width={640}
      centered
      destroyOnClose
      maskClosable
    >
      {open ? <CreateDiaryForm onSuccess={handleSuccess} /> : null}
    </Modal>
  );
};
