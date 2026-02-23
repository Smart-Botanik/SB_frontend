import React, { useCallback, useMemo } from "react";

import { Form as AntdForm } from "antd";
import { Form, Formik } from "formik";
import type { Dayjs } from "dayjs";

import { PLANT_EVENT_FORM_IDS } from "@/core/constants";
import type { IWateringComponent } from "@/interfaces";

import { usePlantEventCreating } from "../../hooks/usePlantEventCreating";

export interface IWateringEventFormValues {
  solution?: unknown;
  drainage?: unknown;
  nutrients?: unknown[];
}

interface WateringEventFormProps {
  plantId: string;
  eventDate: Dayjs;
  tagIds?: string[];
  onSuccess?: () => void;
}

/** Форма добавления события полива (PlantEvent type=watering). */
export const WateringEventForm: React.FC<WateringEventFormProps> = ({
  plantId,
  eventDate,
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
          id={PLANT_EVENT_FORM_IDS.watering}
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
