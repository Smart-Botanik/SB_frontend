import React, { useCallback, useMemo } from "react";

import { Flex, Form as AntdForm } from "antd";
import { Form, Formik } from "formik";
import type { Dayjs } from "dayjs";

import { Humidity, Schedule, Temperature } from "@/modules/Plants/Note/components/organisms/NoteForm/components/Fields";
import { usePlantEventCreating } from "@/modules/Plants/hooks/usePlantEventCreating";

import type { IEnvironmentComponent, ITemperatureRecord } from "@/interfaces";

export interface IEnvironmentEventFormValues {
  humidity?: string;
  lightSchedule?: string;
  temperature?: {
    value?: string;
    unit?: string;
  };
}

interface EnvironmentEventFormProps {
  plantId: string;
  eventDate: Dayjs;
  formId: string;
  onSuccess?: () => void;
}

/** Форма добавления события среды (PlantEvent type=environment). */
export const EnvironmentEventForm: React.FC<EnvironmentEventFormProps> = ({
  plantId,
  eventDate,
  formId,
  onSuccess,
}) => {
  const { createPlantEvent, isLoading } = usePlantEventCreating("environment");

  const initialValues = useMemo<IEnvironmentEventFormValues>(
    () => ({
      humidity: undefined,
      lightSchedule: undefined,
      temperature: { value: undefined, unit: "C" },
    }),
    []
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
        eventDate: eventDate.toISOString(),
        payload,
      });
      onSuccess?.();
    },
    [plantId, createPlantEvent, eventDate, onSuccess]
  );

  return (
    <Formik<IEnvironmentEventFormValues>
      initialValues={initialValues}
      onSubmit={handleSubmit}
      enableReinitialize
    >
      {({ handleSubmit }) => (
        <Form
          id={formId}
          onSubmit={(e: React.FormEvent) => {
            e.preventDefault();
            handleSubmit();
          }}
        >
          <AntdForm.Item label={<strong>Параметры среды</strong>}>
            <Flex vertical gap={8}>
              <Temperature fieldName="temperature" disabled={isLoading} />
              <Humidity fieldName="humidity" disabled={isLoading} />
              <Schedule fieldName="lightSchedule" disabled={isLoading} />
            </Flex>
          </AntdForm.Item>

        </Form>
      )}
    </Formik>
  );
};
