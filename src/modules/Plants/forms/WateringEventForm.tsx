import React, { useCallback, useMemo } from "react";

import { Form as AntdForm } from "antd";
import { Form, Formik } from "formik";
import type { Dayjs } from "dayjs";

import { usePlantEventCreating } from "@/modules/Plants/hooks/usePlantEventCreating";

import type { IWateringComponent } from "@/interfaces";

export interface IWateringEventFormValues {
  solution?: unknown;
  drainage?: unknown;
  nutrients?: unknown[];
}

interface WateringEventFormProps {
  plantId: string;
  eventDate: Dayjs;
  formId: string;
  tagIds?: string[];
  onSuccess?: () => void;
}

/** Форма добавления события полива (PlantEvent type=watering). */
export const WateringEventForm: React.FC<WateringEventFormProps> = ({
  plantId,
  eventDate,
  formId,
  tagIds,
  onSuccess,
}) => {
  const { createPlantEvent, isLoading } = usePlantEventCreating("watering");

  const initialValues = useMemo<IWateringEventFormValues>(
    () => ({
      solution: {},
      drainage: {},
      nutrients: [],
    }),
    []
  );

  const handleSubmit = useCallback(
    async (values: IWateringEventFormValues) => {
      const payload: IWateringComponent = {
        solution: values.solution as IWateringComponent["solution"],
        drainage: values.drainage as IWateringComponent["drainage"],
        nutrients: (values.nutrients ?? []) as IWateringComponent["nutrients"],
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
    <Formik<IWateringEventFormValues>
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
          <AntdForm.Item label="Полив" help="Минимальная форма — расширьте при необходимости">
            <span style={{ color: "#999" }}>Параметры полива (solution, drainage, nutrients)</span>
          </AntdForm.Item>
        </Form>
      )}
    </Formik>
  );
};
