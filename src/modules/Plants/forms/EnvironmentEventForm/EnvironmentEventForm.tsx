import React, { useCallback, useMemo } from "react";

import { Button, DatePicker, Flex, Form as AntdForm } from "antd";
import { Field, Form, Formik } from "formik";
import type { Dayjs } from "dayjs";

import { Humidity, Schedule, Temperature } from "@/modules/Plants/Note/components/organisms/NoteForm/components/Fields";
import { usePlantEventCreating } from "@/modules/Plants/hooks/usePlantEventCreating";

import type { IEnvironmentComponent, ITemperatureRecord } from "@/interfaces";

export interface IEnvironmentEventFormValues {
  eventDate: Dayjs;
  humidity?: string;
  lightSchedule?: string;
  temperature?: {
    value?: string;
    unit?: string;
  };
}

interface EnvironmentEventFormProps {
  plantId: string;
  defaultDate: Dayjs;
  onSuccess?: () => void;
  onCancel?: () => void;
}

/** Форма добавления события среды (PlantEvent type=environment). */
export const EnvironmentEventForm: React.FC<EnvironmentEventFormProps> = ({
  plantId,
  defaultDate,
  onSuccess,
  onCancel,
}) => {
  const { createPlantEvent, isLoading } = usePlantEventCreating("environment");

  const initialValues = useMemo<IEnvironmentEventFormValues>(
    () => ({
      eventDate: defaultDate,
      humidity: undefined,
      lightSchedule: undefined,
      temperature: { value: undefined, unit: "C" },
    }),
    [defaultDate]
  );

  const handleSubmit = useCallback(
    async (values: IEnvironmentEventFormValues) => {
      const payload: IEnvironmentComponent = {
        humidity: values.humidity != null ? parseFloat(values.humidity) : undefined,
        lightSchedule:
          values.lightSchedule != null ? parseInt(values.lightSchedule, 10) : undefined,
        temperature:
          values.temperature?.value != null && values.temperature.value !== ""
            ? {
                value: parseFloat(values.temperature.value),
                unit: values.temperature.unit,
              } as ITemperatureRecord
            : undefined,
      };
      await createPlantEvent({
        plantId,
        eventDate: values.eventDate.toISOString(),
        payload,
      });
      onSuccess?.();
    },
    [plantId, createPlantEvent, onSuccess]
  );

  return (
    <Formik<IEnvironmentEventFormValues>
      initialValues={initialValues}
      onSubmit={handleSubmit}
      enableReinitialize
      validate={values => {
        const errors: Partial<Record<keyof IEnvironmentEventFormValues, string>> = {};
        if (!values.eventDate) {
          errors.eventDate = "Выберите дату";
        }
        return errors;
      }}
    >
      {({ handleSubmit, setFieldValue }) => (
        <Form
          onSubmit={(e: React.FormEvent) => {
            e.preventDefault();
            handleSubmit();
          }}
        >
          <Field name="eventDate">
            {({ field, meta }: { field: { value: Dayjs }; meta: { error?: string } }) => (
              <AntdForm.Item
                label="Дата"
                validateStatus={meta.error ? "error" : undefined}
                help={meta.error}
              >
                <DatePicker
                  style={{ width: "100%" }}
                  format="DD.MM.YYYY"
                  value={field.value}
                  onChange={date => setFieldValue("eventDate", date ?? defaultDate)}
                />
              </AntdForm.Item>
            )}
          </Field>

          <AntdForm.Item label={<strong>Параметры среды</strong>}>
            <Flex vertical gap={8}>
              <Temperature fieldName="temperature" disabled={isLoading} />
              <Humidity fieldName="humidity" disabled={isLoading} />
              <Schedule fieldName="lightSchedule" disabled={isLoading} />
            </Flex>
          </AntdForm.Item>

          <Flex gap={8} style={{ marginTop: 16 }}>
            <Button
              type="primary"
              htmlType="submit"
              loading={isLoading}
              disabled={isLoading}
            >
              Сохранить
            </Button>
            {onCancel && (
              <Button onClick={onCancel} disabled={isLoading}>
                Отмена
              </Button>
            )}
          </Flex>
        </Form>
      )}
    </Formik>
  );
};
