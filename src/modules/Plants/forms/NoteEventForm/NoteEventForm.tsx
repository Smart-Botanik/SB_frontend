import React, { useCallback, useMemo } from "react";

import { Form as AntdForm, Input } from "antd";
import { Field, Form, Formik } from "formik";
import type { Dayjs } from "dayjs";

import { PLANT_EVENT_FORM_IDS } from "@/core/constants";
import type { INoteComponent } from "@/interfaces";

import { usePlantEventCreating } from "../../hooks/usePlantEventCreating";

export interface INoteEventFormValues {
  title?: string;
  description?: string;
}

interface NoteEventFormProps {
  plantId: string;
  eventDate: Dayjs;
  tagIds?: string[];
  onSuccess?: () => void;
}

/** Форма добавления события заметки (PlantEvent type=note). */
export const NoteEventForm: React.FC<NoteEventFormProps> = ({
  plantId,
  eventDate,
  tagIds,
  onSuccess,
}) => {
  const { createPlantEvent, isLoading } = usePlantEventCreating("note");

  const initialValues = useMemo<INoteEventFormValues>(
    () => ({
      title: "",
      description: "",
    }),
    []
  );

  const handleSubmit = useCallback(
    async (values: INoteEventFormValues) => {
      const payload: INoteComponent = {
        title: values.title?.trim() || undefined,
        description: values.description?.trim() || undefined,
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
    <Formik<INoteEventFormValues>
      initialValues={initialValues}
      onSubmit={handleSubmit}
      enableReinitialize
    >
      {({ handleSubmit }) => (
        <Form
          id={PLANT_EVENT_FORM_IDS.note}
          onSubmit={(e: React.FormEvent) => {
            e.preventDefault();
            handleSubmit();
          }}
        >
          <Field name="title">
            {({ field, meta }: { field: { value?: string; name: string }; meta: { error?: string } }) => (
              <AntdForm.Item
                label="Заголовок"
                validateStatus={meta.error ? "error" : undefined}
                help={meta.error}
              >
                <Input
                  {...field}
                  value={field.value ?? ""}
                  placeholder="Введите заголовок"
                  size="small"
                  disabled={isLoading}
                />
              </AntdForm.Item>
            )}
          </Field>

          <Field name="description">
            {({ field, meta }: { field: { value?: string; name: string }; meta: { error?: string } }) => (
              <AntdForm.Item
                label="Описание"
                validateStatus={meta.error ? "error" : undefined}
                help={meta.error}
              >
                <Input.TextArea
                  {...field}
                  value={field.value ?? ""}
                  placeholder="Введите описание"
                  autoSize={{ minRows: 3, maxRows: 6 }}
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
