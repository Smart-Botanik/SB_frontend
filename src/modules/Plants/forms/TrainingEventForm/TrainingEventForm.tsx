import React, { useCallback, useMemo } from "react";

import { Flex, Form as AntdForm, Image, Input, Select, Typography } from "antd";
import { Field, Form, Formik } from "formik";
import type { Dayjs } from "dayjs";

import { PLANT_EVENT_FORM_IDS } from "@/core/constants";
import { ETrainingType } from "@/core/enums";
import type { ITrainingComponent } from "@/interfaces";

import { usePlantEventCreating } from "../../hooks/usePlantEventCreating";
import {
  trainingIconsMap,
  trainingLabels,
} from "../../Note/components/organisms/NoteForm/components/Fields/TechniquesRadio";

export interface ITrainingEventFormValues {
  technique?: ETrainingType;
  description?: string;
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
  tagIds,
  onSuccess,
}) => {
  const { createPlantEvent, isLoading } = usePlantEventCreating("training");

  const initialValues = useMemo<ITrainingEventFormValues>(
    () => ({
      technique: undefined,
      description: "",
    }),
    []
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
        tagIds,
      });
      onSuccess?.();
    },
    [plantId, createPlantEvent, eventDate, tagIds, onSuccess]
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
      {({ handleSubmit, setFieldValue }) => (
        <Form
          id={PLANT_EVENT_FORM_IDS.training}
          onSubmit={(e: React.FormEvent) => {
            e.preventDefault();
            handleSubmit();
          }}
        >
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
