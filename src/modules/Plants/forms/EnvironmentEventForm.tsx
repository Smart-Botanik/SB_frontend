import React, { useCallback, useMemo } from "react";

import { Form as AntdForm, InputNumber } from "antd";
import { Field, Form, Formik } from "formik";
import type { Dayjs } from "dayjs";

import { usePlantEventCreating } from "@/modules/Plants/hooks/usePlantEventCreating";

import type { IEnvironmentComponent } from "@/interfaces";

export interface IEnvironmentEventFormValues {
  humidity?: number;
  lightSchedule?: number;
  temperature?: number;
}

interface EnvironmentEventFormProps {
  plantId: string;
  eventDate: Dayjs;
  formId: string;
  tagIds?: string[];
  onSuccess?: () => void;
}

/** Форма добавления события среды (PlantEvent type=environment). */
export const EnvironmentEventForm: React.FC<EnvironmentEventFormProps> = ({
  plantId,
  eventDate,
  formId,
  tagIds,
  onSuccess,
}) => {
  const { createPlantEvent, isLoading } = usePlantEventCreating("environment");

  const initialValues = useMemo<IEnvironmentEventFormValues>(
    () => ({
      humidity: undefined,
      lightSchedule: undefined,
      temperature: undefined,
    }),
    []
  );

  const handleSubmit = useCallback(
    async (values: IEnvironmentEventFormValues) => {
      const payload: IEnvironmentComponent = {
        humidity: values.humidity,
        lightSchedule: values.lightSchedule,
        temperature:
          values.temperature != null
            ? { value: values.temperature, unit: "c" as const }
            : undefined,
      };
      await createPlantEvent({
        plantId,
        eventDate: eventDate.toISOString(),
        payload,
        tagIds,
      });
      onSuccess?.();
    },
    [plantId, createPlantEvent, eventDate, tagIds, onSuccess]
  );

  return (
    <Formik<IEnvironmentEventFormValues>
      initialValues={initialValues}
      onSubmit={handleSubmit}
      enableReinitialize
    >
      {({ handleSubmit, setFieldValue }) => (
        <Form
          id={formId}
          onSubmit={(e: React.FormEvent) => {
            e.preventDefault();
            handleSubmit();
          }}
        >
          <Field name="humidity">
            {({ field }: { field: { value?: number } }) => (
              <AntdForm.Item label="Влажность %">
                <InputNumber
                  min={0}
                  max={100}
                  value={field.value}
                  onChange={v => setFieldValue("humidity", v ?? undefined)}
                  size="small"
                  style={{ width: "100%" }}
                  disabled={isLoading}
                />
              </AntdForm.Item>
            )}
          </Field>
          <Field name="lightSchedule">
            {({ field }: { field: { value?: number } }) => (
              <AntdForm.Item label="Часы света">
                <InputNumber
                  min={0}
                  max={24}
                  value={field.value}
                  onChange={v => setFieldValue("lightSchedule", v ?? undefined)}
                  size="small"
                  style={{ width: "100%" }}
                  disabled={isLoading}
                />
              </AntdForm.Item>
            )}
          </Field>
          <Field name="temperature">
            {({ field }: { field: { value?: number } }) => (
              <AntdForm.Item label="Температура °C">
                <InputNumber
                  value={field.value}
                  onChange={v => setFieldValue("temperature", v ?? undefined)}
                  size="small"
                  style={{ width: "100%" }}
                  disabled={isLoading}
                />
              </AntdForm.Item>
            )}
          </Field>
        </Form>
      )}
    </Formik>
  );
};
