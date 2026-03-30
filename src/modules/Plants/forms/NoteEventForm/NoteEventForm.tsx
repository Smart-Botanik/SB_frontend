import React, { useCallback, useMemo } from "react";

import { Form as AntdForm, Input } from "antd";
import { Field, Form, Formik } from "formik";

import { EventFormTags } from "../../components/EventFormTags";
import { usePlantEventCreating } from "../../hooks/usePlantEventCreating";

import type { INoteComponent } from "@/interfaces";
import type { Dayjs } from "dayjs";

import { useGetTagsByCategoryQuery } from "@/core/api";
import { PLANT_EVENT_FORM_IDS } from "@/core/constants";


export interface INoteEventFormValues {
  title?: string;
  description?: string;
  tagIds: string[];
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
  tagIds: initialTagIds,
  onSuccess,
}) => {
  const { createPlantEvent, isLoading } = usePlantEventCreating("note");
  const { data: tagsByCategory = [] } = useGetTagsByCategoryQuery("note");
  const showTags = tagsByCategory.length > 0 || (initialTagIds != null && initialTagIds.length > 0);

  const initialValues = useMemo<INoteEventFormValues>(
    () => ({
      title: "",
      description: "",
      tagIds: initialTagIds ?? [],
    }),
    [initialTagIds]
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
        tagIds: values.tagIds,
      });
      onSuccess?.();
    },
    [plantId, createPlantEvent, eventDate, onSuccess]
  );

  return (
    <Formik<INoteEventFormValues>
      initialValues={initialValues}
      onSubmit={handleSubmit}
      enableReinitialize
    >
      {({ values, handleSubmit, setFieldValue }) => (
        <Form
          id={PLANT_EVENT_FORM_IDS.note}
          onSubmit={(e: React.FormEvent) => {
            e.preventDefault();
            handleSubmit();
          }}
        >
          {showTags && (
            <AntdForm.Item
              label="Теги"
              style={{ marginBottom: 24 }}
            >
              <EventFormTags>
                <EventFormTags.Static
                  category="note"
                  value={values.tagIds}
                  onChange={ids => setFieldValue("tagIds", ids)}
                  disabled={isLoading}
                />
              </EventFormTags>
            </AntdForm.Item>
          )}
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
