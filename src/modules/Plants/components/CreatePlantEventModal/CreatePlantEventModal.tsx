import React, { useCallback, useMemo } from "react";

import {
  CloudOutlined,
  EnvironmentOutlined,
  FileTextOutlined,
  HeartOutlined,
  RiseOutlined,
  ThunderboltOutlined,
} from "@ant-design/icons";
import { Button, DatePicker, Divider, Form as AntdForm, Modal } from "antd";
import dayjs from "dayjs";
import { Field, Form, Formik } from "formik";

import styles from "./CreatePlantEventModal.module.scss";

import type { EPlantEventType } from "@/interfaces";

import { PLANT_EVENT_FORM_IDS, PLANT_EVENT_TYPES } from "@/core/constants";
import {
  EnvironmentEventForm,
  HealthEventForm,
  MeasurementEventForm,
  NoteEventForm,
  TrainingEventForm,
  WateringEventForm,
} from "@/modules/Plants/forms";


const EVENT_TYPE_ICONS: Record<EPlantEventType, React.ReactNode> = {
  note: <FileTextOutlined />,
  watering: <CloudOutlined />,
  environment: <EnvironmentOutlined />,
  training: <ThunderboltOutlined />,
  measurement: <RiseOutlined />,
  health: <HeartOutlined />,
  phase_change: <EnvironmentOutlined />,
};

export interface ICreatePlantEventFormValues {
  eventDate: dayjs.Dayjs;
  type: EPlantEventType;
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
        const isFormActive = values.type;
        const modalFooter = [
          <Button key="cancel" onClick={() => handleCancel(resetForm)} size="small">
            Отмена
          </Button>,
          <Button
            key="submit"
            type="primary"
            loading={isLoading}
            size="small"
            htmlType={isFormActive ? "submit" : undefined}
            form={isFormActive ? PLANT_EVENT_FORM_IDS[values.type] : undefined}
            onClick={!isFormActive ? () => handleSubmit() : undefined}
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
                      suffixIcon={null}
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
                    <div className={styles.eventTypeTags}>
                      {PLANT_EVENT_TYPES.map(({ value, label }) => (
                        <Button
                          key={value}
                          type={field.value === value ? "primary" : "default"}
                          size="small"
                          icon={EVENT_TYPE_ICONS[value]}
                          className={styles.eventTypeTag}
                          data-testid={`plant-event-type-${value}`}
                          onClick={() => setFieldValue("type", value)}
                        >
                          {label}
                        </Button>
                      ))}
                    </div>
                  </AntdForm.Item>
                )}
              </Field>
            </Form>

            {isFormActive && (
              <>
                <Divider />
                {values.type === "watering" && (
                  <WateringEventForm
                    plantId={plantId}
                    eventDate={values.eventDate}
                    onSuccess={handlePayloadSuccess}
                  />
                )}
                {values.type === "environment" && (
                  <EnvironmentEventForm
                    plantId={plantId}
                    eventDate={values.eventDate}
                    onSuccess={handlePayloadSuccess}
                  />
                )}
                {values.type === "note" && (
                  <NoteEventForm
                    plantId={plantId}
                    eventDate={values.eventDate}
                    onSuccess={handlePayloadSuccess}
                  />
                )}
                {values.type === "training" && (
                  <TrainingEventForm
                    plantId={plantId}
                    eventDate={values.eventDate}
                    onSuccess={handlePayloadSuccess}
                  />
                )}
                {values.type === "measurement" && (
                  <MeasurementEventForm
                    plantId={plantId}
                    eventDate={values.eventDate}
                    onSuccess={handlePayloadSuccess}
                  />
                )}
                {values.type === "health" && (
                  <HealthEventForm
                    plantId={plantId}
                    eventDate={values.eventDate}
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
