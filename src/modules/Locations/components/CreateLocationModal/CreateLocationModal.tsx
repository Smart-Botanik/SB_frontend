import React, { useCallback } from "react";

import { Modal } from "antd";

import { LocationForm } from "../LocationForm";

import { useCreateLocation } from "@/core/hooks";

export type CreateLocationModalProps = {
  open: boolean;
  onClose: () => void;
};

export const CreateLocationModal: React.FC<CreateLocationModalProps> = ({ open, onClose }) => {
  const handleSuccess = useCallback(() => {
    onClose();
  }, [onClose]);

  const { createLocation, isCreating } = useCreateLocation({
    onSuccess: handleSuccess,
  });

  return (
    <Modal
      open={open}
      title="Новая локация"
      onCancel={onClose}
      footer={null}
      width={480}
      centered
      destroyOnClose
      maskClosable
    >
      {open ? <LocationForm isLoading={isCreating} onSubmit={createLocation} /> : null}
    </Modal>
  );
};
