import React, { useEffect } from "react";

import {
  CloudOutlined,
  EnvironmentOutlined,
  FileTextOutlined,
  ThunderboltOutlined,
} from "@ant-design/icons";
import { Button, DatePicker, Flex, Form, Modal, Radio, Typography } from "antd";
import dayjs from "dayjs";

import { PLANT_EVENT_TYPES } from "./constants";

import { useCreatePlantEventMutation } from "@/core/api";
import type { EPlantEventType } from "@/interfaces";

interface CreatePlantEventModalProps {
  open: boolean;
  plantId: string;
  defaultDate: dayjs.Dayjs;
  onClose: () => void;
  onSuccess?: () => void;
}

const EVENT_TYPE_ICONS: Record<EPlantEventType, React.ReactNode> = {
  note: <FileTextOutlined />,
  watering: <CloudOutlined />,
  environment: <EnvironmentOutlined />,
  training: <ThunderboltOutlined />,
  booster: <ThunderboltOutlined />,
  disease: <FileTextOutlined />,
};

export const CreatePlantEventModal: React.FC<CreatePlantEventModalProps> = ({
  open,
  plantId,
  defaultDate,
  onClose,
  onSuccess,
}) => {
  const [form] = Form.useForm<{ eventDate: dayjs.Dayjs; type: EPlantEventType }>();
  const [createPlantEvent, { isLoading }] = useCreatePlantEventMutation();

  const handleSubmit = async () => {
    try {
      const values = await form.validateFields();
      await createPlantEvent({
        plantId,
        eventDate: values.eventDate.toISOString(),
        type: values.type,
      }).unwrap();
      form.resetFields();
      onSuccess?.();
      onClose();
    } catch {
      // Form validation or API error — handled by Form/Modal
    }
  };

  const handleCancel = () => {
    form.resetFields();
    onClose();
  };

  useEffect(() => {
    if (open) {
      form.setFieldsValue({ eventDate: defaultDate, type: "note" });
    }
  }, [open, defaultDate, form]);

  return (
    <Modal
      title="Добавить событие"
      open={open}
      onCancel={handleCancel}
      footer={[
        <Button key="cancel" onClick={handleCancel}>
          Отмена
        </Button>,
        <Button key="submit" type="primary" loading={isLoading} onClick={handleSubmit}>
          Создать
        </Button>,
      ]}
      destroyOnClose
    >
      <Form form={form} layout="vertical">
        <Form.Item
          name="eventDate"
          label="Дата"
          rules={[{ required: true, message: "Выберите дату" }]}
        >
          <DatePicker style={{ width: "100%" }} format="DD.MM.YYYY" />
        </Form.Item>

        <Form.Item name="type" label="Тип события" rules={[{ required: true }]}>
          <Radio.Group>
            {PLANT_EVENT_TYPES.map(({ value, label }) => (
              <Radio key={value} value={value}>
                <Flex align="center" gap={8} style={{ display: "inline-flex" }}>
                  {EVENT_TYPE_ICONS[value]}
                  <Typography.Text>{label}</Typography.Text>
                </Flex>
              </Radio>
            ))}
          </Radio.Group>
        </Form.Item>
      </Form>
    </Modal>
  );
};
