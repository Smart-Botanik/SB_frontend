import React, { useCallback, useMemo } from "react";

import { Flex } from "antd";
import { Form, Formik } from "formik";
import type { Dayjs } from "dayjs";

import { WateringField } from "@/modules/Plants/Note/components/organisms/NoteForm/components/WateringField";
import { usePlantEventCreating } from "@/modules/Plants/hooks/usePlantEventCreating";

import type { IWateringComponent, IWateringItem } from "@/interfaces";

export interface IWateringEventFormValues {
  waterings: Partial<IWateringItem>[];
}

interface WateringEventFormProps {
  plantId: string;
  eventDate: Dayjs;
  formId: string;
  onSuccess?: () => void;
}

/** Форма добавления события полива (PlantEvent type=watering). */
export const WateringEventForm: React.FC<WateringEventFormProps> = ({
  plantId,
  eventDate,
  formId,
  onSuccess,
}) => {
  const { createPlantEvent, isLoading } = usePlantEventCreating("watering");

  const initialValues = useMemo<IWateringEventFormValues>(
    () => ({
      waterings: [{}],
    }),
    []
  );

  const handleSubmit = useCallback(
    async (values: IWateringEventFormValues) => {
      const w = values.waterings[0];
      const payload: IWateringComponent = {
        solution: w?.solution,
        drainage: w?.drainage,
        nutrients: w?.nutrients ?? [],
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
          <WateringField name="waterings" singleWatering disabled={isLoading} />
        </Form>
      )}
    </Formik>
  );
};
