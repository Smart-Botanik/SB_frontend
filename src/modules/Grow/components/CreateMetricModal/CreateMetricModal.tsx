import { useCallback, useState } from "react";

import { Form, Input, Modal, message } from "antd";
import { UxFormField } from "@growing/ui";

import { useAppRouter, useMetrics } from "@/core/hooks";

export type CreateMetricModalProps = {
  open: boolean;
  onClose: () => void;
};

export function CreateMetricModal({ open, onClose }: CreateMetricModalProps) {
  const [form] = Form.useForm<{ name: string; description?: string }>();
  const { createMetric } = useMetrics({ autoFetch: false });
  const { goToMetricPage } = useAppRouter();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleClose = useCallback(() => {
    form.resetFields();
    onClose();
  }, [form, onClose]);

  const handleSubmit = useCallback(async () => {
    const values = await form.validateFields();
    const name = values.name.trim();
    if (!name) {
      message.error("Укажите название метрики");
      return;
    }

    setIsSubmitting(true);
    try {
      const created = await createMetric({
        name,
        description: values.description?.trim() || null,
      });
      message.success("Метрика создана");
      handleClose();
      if (created?.id) {
        goToMetricPage(created.id);
      }
    } catch (error) {
      console.error("Failed to create metric:", error);
      message.error("Не удалось создать метрику");
    } finally {
      setIsSubmitting(false);
    }
  }, [createMetric, form, goToMetricPage, handleClose]);

  return (
    <Modal
      open={open}
      title="Новая метрика"
      okText="Создать"
      cancelText="Отмена"
      confirmLoading={isSubmitting}
      onCancel={handleClose}
      onOk={() => void handleSubmit()}
      destroyOnClose
      centered
      width={480}
    >
      {open ? (
        <Form form={form} layout="vertical" style={{ marginTop: 8 }}>
          <UxFormField
            name="name"
            label="Название"
            rules={[{ required: true, message: "Укажите название" }]}
          >
            <Input placeholder="Например: Дача 2026" autoFocus />
          </UxFormField>
          <UxFormField name="description" label="Описание">
            <Input.TextArea rows={3} placeholder="Необязательно" />
          </UxFormField>
        </Form>
      ) : null}
    </Modal>
  );
}
