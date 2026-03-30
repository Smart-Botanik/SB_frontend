import React, { useCallback, useMemo } from "react";

import { Flex, Form as AntdForm, Image, Input, Select, Typography } from "antd";
import { Field, Form, Formik } from "formik";

import { EventFormTags } from "../../components/EventFormTags";
import { usePlantEventCreating } from "../../hooks/usePlantEventCreating";
import {
  trainingIconsMap,
  trainingLabels,
} from "../../Note/components/organisms/NoteForm/components/Fields/TechniquesRadio";

import type { ITrainingComponent } from "@/interfaces";
import type { Dayjs } from "dayjs";

import { useGetTagsByCategoryQuery } from "@/core/api";
import { PLANT_EVENT_FORM_IDS } from "@/core/constants";
import { ETrainingType } from "@/core/enums";


export interface ITrainingEventFormValues {
  technique?: ETrainingType;
  description?: string;
  tagIds: string[];
}

interface TrainingEventFormProps {
  plantId: string;
  eventDate: Dayjs;
  tagIds?: string[];
  onSuccess?: () => void;
}

/** Форма добавления события тренировки (PlantEvent type=training). */
export const TrainingEventForm: React.FC<TrainingEventFormProps> = ({
  plantId,
  eventDate,
  tagIds: initialTagIds,
  onSuccess,
}) => {
  const { createPlantEvent, isLoading } = usePlantEventCreating("training");
  const { data: tagsByCategory = [] } = useGetTagsByCategoryQuery("training");
  const showTags = tagsByCategory.length > 0 || (initialTagIds != null && initialTagIds.length > 0);

  const initialValues = useMemo<ITrainingEventFormValues>(
    () => ({
      technique: undefined,
      description: "",
      tagIds: initialTagIds ?? [],
    }),
    [initialTagIds]
  );

  const handleSubmit = useCallback(
    async (values: ITrainingEventFormValues) => {
      const payload: ITrainingComponent = {
        technique: values.technique as ETrainingType,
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
    <Formik<ITrainingEventFormValues>
      initialValues={initialValues}
      onSubmit={handleSubmit}
      enableReinitialize
      validate={values => {
        const errors: Partial<Record<keyof ITrainingEventFormValues, string>> = {};
        if (!values.technique) {
          errors.technique = "Выберите технику";
        }
        return errors;
      }}
    >
      {({ values, handleSubmit, setFieldValue }) => (
        <Form
          id={PLANT_EVENT_FORM_IDS.training}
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
                  category="training"
                  value={values.tagIds}
                  onChange={ids => setFieldValue("tagIds", ids)}
                  disabled={isLoading}
                />
              </EventFormTags>
            </AntdForm.Item>
          )}
          <Field name="technique">
            {({ field, meta }: { field: { value?: ETrainingType }; meta: { error?: string } }) => (
              <AntdForm.Item
                label="Техника"
                validateStatus={meta.error ? "error" : undefined}
                help={meta.error}
              >
                <Select
                  className="techinques-select"
                  value={field.value}
                  placeholder="Выберите технику"
                  size="small"
                  disabled={isLoading}
                  optionLabelProp="label"
                  onChange={value => setFieldValue("technique", value)}
                  options={Object.values(ETrainingType).map(value => ({
                    value,
                    label: (
                      <Flex align="center" gap={8}>
                        <Image
                          src={trainingIconsMap[value]}
                          width={20}
                          height={20}
                          preview={false}
                        />
                        <Typography.Text>{trainingLabels[value]}</Typography.Text>
                      </Flex>
                    ),
                  }))}
                />
              </AntdForm.Item>
            )}
          </Field>

          <Field name="description">
            {({
              field,
              meta,
            }: {
              field: { value?: string; name: string };
              meta: { error?: string };
            }) => (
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
