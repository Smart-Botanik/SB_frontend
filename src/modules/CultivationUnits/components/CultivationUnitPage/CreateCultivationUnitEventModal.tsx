import React, { useState } from "react";

import { DatePicker, Form, Input, Modal } from "antd";
import dayjs from "dayjs";

import { useCreateCultivationUnitEvent } from "@/core/hooks";

interface CreateCultivationUnitEventModalProps {
  open: boolean;
  cultivationUnitId: string;
  onClose: () => void;
  onCreated?: () => void;
}

export const CreateCultivationUnitEventModal: React.FC<CreateCultivationUnitEventModalProps> = ({
  open,
  cultivationUnitId,
  onClose,
  onCreated,
}) => {
  const [note, setNote] = useState("");
  const [occurredAt, setOccurredAt] = useState(() => dayjs());
  const { createCultivationUnitEvent, isCreating } = useCreateCultivationUnitEvent();

  const handleClose = () => {
    setNote("");
    setOccurredAt(dayjs());
    onClose();
  };

  const handleSubmit = async () => {
    await createCultivationUnitEvent({
      cultivationUnitId,
      note,
      occurredAt: occurredAt.toDate().toISOString(),
    });
    handleClose();
    onCreated?.();
  };

  return (
    <Modal
      title="Новое событие"
      open={open}
      onCancel={handleClose}
      onOk={() => void handleSubmit()}
      okText="Добавить"
      cancelText="Отмена"
      confirmLoading={isCreating}
      destroyOnClose
    >
      <Form layout="vertical">
        <Form.Item label="Дата и время" required>
          <DatePicker
            showTime
            style={{ width: "100%" }}
            value={occurredAt}
            onChange={value => setOccurredAt(value ?? dayjs())}
          />
        </Form.Item>
        <Form.Item label="Заметка" required>
          <Input.TextArea
            rows={4}
            value={note}
            onChange={e => setNote(e.target.value)}
            placeholder="Что произошло в окружении?"
          />
        </Form.Item>
      </Form>
    </Modal>
  );
};
