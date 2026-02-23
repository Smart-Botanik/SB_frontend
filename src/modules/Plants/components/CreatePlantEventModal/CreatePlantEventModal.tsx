import React, { useCallback, useMemo } from "react";

import {
  CloudOutlined,
  EnvironmentOutlined,
  FileTextOutlined,
  ThunderboltOutlined,
} from "@ant-design/icons";
import {
  Button,
  DatePicker,
  Divider,
  Flex,
  Form as AntdForm,
  Modal,
  Radio,
  Select,
  Typography,
} from "antd";
import { Field, Form, Formik } from "formik";
import dayjs from "dayjs";

import { PLANT_EVENT_TYPES } from "@/core/constants";
import {
  EnvironmentEventForm,
  NoteEventForm,
  TrainingEventForm,
  WateringEventForm,
} from "@/modules/Plants/forms";
import type { EPlantEventType } from "@/interfaces";
import { useGetTagsByCategoryQuery, type TTagCategory } from "@/core/api";

const EVENT_TYPE_ICONS: Record<EPlantEventType, React.ReactNode> = {
  note: <FileTextOutlined />,
  watering: <CloudOutlined />,
  environment: <EnvironmentOutlined />,
  training: <ThunderboltOutlined />,
  booster: <ThunderboltOutlined />,
  disease: <FileTextOutlined />,
};

const TAG_CATEGORY_TYPES: EPlantEventType[] = ["note", "watering", "environment", "training"];

/**
 * Компонент выбора тегов. Вынесен отдельно, чтобы useGetTagsByCategoryQuery
 * вызывался на верхнем уровне (Rules of Hooks).
 */
const TagsMultiSelectByCategory: React.FC<{
  category: TTagCategory;
  value: string[];
  onChange: (ids: string[]) => void;
}> = ({ category, value, onChange }) => {
  const { data: tags = [] } = useGetTagsByCategoryQuery(category, { skip: !category });
  return (
    <AntdForm.Item label="Теги" style={{ marginTop: 16 }}>
      <Select
        mode="multiple"
        placeholder="Выберите теги"
        size="small"
        style={{ width: "100%" }}
        value={value}
        onChange={val => onChange(val ?? [])}
        options={tags.map(t => ({ value: t.id, label: t.name }))}
        allowClear
      />
    </AntdForm.Item>
  );
};

export interface ICreatePlantEventFormValues {
  eventDate: dayjs.Dayjs;
  type: EPlantEventType;
  tagIds: string[];
}

interface CreatePlantEventModalProps {
  open: boolean;
  plantId: string;
  defaultDate: dayjs.Dayjs;
  onClose: () => void;
  onSubmit: (values: ICreatePlantEventFormValues) => void | Promise<void>;
  onSuccess?: () => void;
  isLoading?: boolean;
}

export const CreatePlantEventModal: React.FC<CreatePlantEventModalProps> = ({
  open,
  plantId,
  defaultDate,
  onClose,
  onSubmit,
  onSuccess,
  isLoading = false,
}) => {
  const initialValues = useMemo<ICreatePlantEventFormValues>(
    () => ({
      eventDate: defaultDate,
      type: "note",
      tagIds: [],
    }),
    [defaultDate]
  );

  const handleSubmit = useCallback(
    async (values: ICreatePlantEventFormValues, resetForm: () => void) => {
      await onSubmit(values);
      resetForm();
      onClose();
    },
    [onClose, onSubmit]
  );

  const handleCancel = useCallback(
    (resetForm: () => void) => {
      resetForm();
      onClose();
    },
    [onClose]
  );

  return (
    <Formik<ICreatePlantEventFormValues>
      initialValues={initialValues}
      enableReinitialize
      validate={values => {
        const errors: Partial<Record<keyof ICreatePlantEventFormValues, string>> = {};
        if (!values.type) {
          errors.type = "Выберите тип";
        }
        if (!values.eventDate) {
          errors.eventDate = "Выберите дату";
        }
        return errors;
      }}
      onSubmit={(values, { resetForm }) => handleSubmit(values, resetForm)}
    >
      {({ values, handleSubmit, setFieldValue, resetForm }) => {
        const isPayloadForm =
          values.type === "watering" ||
          values.type === "environment" ||
          values.type === "note" ||
          values.type === "training";
        const showTags =
          isPayloadForm && TAG_CATEGORY_TYPES.includes(values.type);
        const tagCategory = showTags ? (values.type as TTagCategory) : null;
        const payloadFormId =
          values.type === "watering"
            ? "watering-event-form"
            : values.type === "environment"
              ? "environment-event-form"
              : values.type === "note"
                ? "note-event-form"
                : values.type === "training"
                  ? "training-event-form"
                  : undefined;
        const modalFooter = [
          <Button key="cancel" onClick={() => handleCancel(resetForm)} size="small">
            Отмена
          </Button>,
          <Button
            key="submit"
            type="primary"
            loading={isLoading}
            size="small"
            htmlType={isPayloadForm ? "submit" : undefined}
            form={payloadFormId}
            onClick={!isPayloadForm ? () => handleSubmit() : undefined}
          >
            Создать
          </Button>,
        ];
        const handlePayloadSuccess = () => {
          resetForm();
          onSuccess?.();
          onClose();
        };

        return (
          <Modal
            title="Добавить событие"
            open={open}
            onCancel={() => handleCancel(resetForm)}
            footer={modalFooter}
            destroyOnClose
          >
            <Form>
              <Field name="eventDate">
                {({ field, meta }: { field: { value: dayjs.Dayjs }; meta: { error?: string } }) => (
                  <AntdForm.Item
                    label="Дата"
                    validateStatus={meta.error ? "error" : undefined}
                    help={meta.error}
                  >
                    <DatePicker
                      style={{ width: "100%" }}
                      format="DD.MM.YYYY"
                      size="small"
                      value={field.value}
                      onChange={date => setFieldValue("eventDate", date ?? defaultDate)}
                    />
                  </AntdForm.Item>
                )}
              </Field>

              <Field name="type">
                {({
                  field,
                  meta,
                }: {
                  field: { value: EPlantEventType };
                  meta: { error?: string };
                }) => (
                  <AntdForm.Item
                    label="Тип события"
                    validateStatus={meta.error ? "error" : undefined}
                    help={meta.error}
                  >
                    <Radio.Group
                      value={field.value}
                      onChange={event => setFieldValue("type", event.target.value)}
                    >
                      {PLANT_EVENT_TYPES.map(({ value, label }) => (
                        <Radio key={value} value={value}>
                          <Flex align="center" gap={8} style={{ display: "inline-flex" }}>
                            {EVENT_TYPE_ICONS[value]}
                            <Typography.Text>{label}</Typography.Text>
                          </Flex>
                        </Radio>
                      ))}
                    </Radio.Group>
                  </AntdForm.Item>
                )}
              </Field>

              {tagCategory && (
                <TagsMultiSelectByCategory
                  category={tagCategory}
                  value={values.tagIds}
                  onChange={ids => setFieldValue("tagIds", ids)}
                />
              )}
            </Form>

            {isPayloadForm && (
              <>
                <Divider />
                {values.type === "watering" && (
                  <WateringEventForm
                    plantId={plantId}
                    eventDate={values.eventDate}
                    formId="watering-event-form"
                    tagIds={values.tagIds}
                    onSuccess={handlePayloadSuccess}
                  />
                )}
                {values.type === "environment" && (
                  <EnvironmentEventForm
                    plantId={plantId}
                    eventDate={values.eventDate}
                    formId="environment-event-form"
                    tagIds={values.tagIds}
                    onSuccess={handlePayloadSuccess}
                  />
                )}
                {values.type === "note" && (
                  <NoteEventForm
                    plantId={plantId}
                    eventDate={values.eventDate}
                    formId="note-event-form"
                    tagIds={values.tagIds}
                    onSuccess={handlePayloadSuccess}
                  />
                )}
                {values.type === "training" && (
                  <TrainingEventForm
                    plantId={plantId}
                    eventDate={values.eventDate}
                    formId="training-event-form"
                    tagIds={values.tagIds}
                    onSuccess={handlePayloadSuccess}
                  />
                )}
              </>
            )}
          </Modal>
        );
      }}
    </Formik>
  );
};
