import React, { useCallback, useMemo } from "react";

import { Button, DatePicker, Flex, Form as AntdForm } from "antd";
import { Field, Form, Formik } from "formik";
import type { Dayjs } from "dayjs";

import { WateringField } from "@/modules/Plants/Note/components/organisms/NoteForm/components/WateringField";
import { usePlantEventCreating } from "@/modules/Plants/hooks/usePlantEventCreating";

import type { IWateringComponent, IWateringItem } from "@/interfaces";

export interface IWateringEventFormValues {
  eventDate: Dayjs;
  waterings: Partial<IWateringItem>[];
}

interface WateringEventFormProps {
  plantId: string;
  defaultDate: Dayjs;
  onSuccess?: () => void;
  onCancel?: () => void;
}

/** Форма добавления события полива (PlantEvent type=watering). */
export const WateringEventForm: React.FC<WateringEventFormProps> = ({
  plantId,
  defaultDate,
  onSuccess,
  onCancel,
}) => {
  const { createPlantEvent, isLoading } = usePlantEventCreating("watering");

  const initialValues = useMemo<IWateringEventFormValues>(
    () => ({
      eventDate: defaultDate,
      waterings: [{}],
    }),
    [defaultDate]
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
        eventDate: values.eventDate.toISOString(),
        payload,
      });
      onSuccess?.();
    },
    [plantId, createPlantEvent, onSuccess]
  );

  return (
    <Formik<IWateringEventFormValues>
      initialValues={initialValues}
      onSubmit={handleSubmit}
      enableReinitialize
      validate={values => {
        const errors: Partial<Record<keyof IWateringEventFormValues, string>> = {};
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
                style={{ marginBottom: 10 }}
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

          <WateringField name="waterings" singleWatering disabled={isLoading} />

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
