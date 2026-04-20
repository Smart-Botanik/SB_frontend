import React, { useCallback, useMemo } from "react";

import { Flex, Form as AntdForm, Input } from "antd";
import { Field, Form, Formik } from "formik";

import { EventFormTags } from "../../components/EventFormTags";
import { usePlantEventCreating } from "../../hooks/usePlantEventCreating";
import { Humidity, Schedule, Temperature } from "../../Note/components/organisms/NoteForm/components/Fields";

import type { IEnvironmentComponent } from "@/interfaces";
import type { Dayjs } from "dayjs";

import { useGetTagsByCategoryQuery } from "@/core/api";
import { PhotoController } from "@/core/components/molecules/PhotoController/PhotoController";
import { PLANT_EVENT_FORM_IDS } from "@/core/constants";
import { ETemperatureUnit } from "@/core/enums";


export interface IEnvironmentEventFormValues {
  humidity?: number | string;
  lightSchedule?: number | string;
  temperature?: number | string;
  description?: string;
  photos?: IEnvironmentComponent["photos"];
  tagIds: string[];
}

interface EnvironmentEventFormProps {
  plantId: string;
  eventDate: Dayjs;
  tagIds?: string[];
  onSuccess?: () => void;
}

/** Форма добавления события среды (PlantEvent type=environment). */
export const EnvironmentEventForm: React.FC<EnvironmentEventFormProps> = ({
  plantId,
  eventDate,
  tagIds: initialTagIds,
  onSuccess,
}) => {
  const { createPlantEvent, isLoading } = usePlantEventCreating("environment");
  const { data: tagsByCategory = [] } = useGetTagsByCategoryQuery("environment");
  const showTags = tagsByCategory.length > 0 || (initialTagIds != null && initialTagIds.length > 0);

  const initialValues = useMemo<IEnvironmentEventFormValues>(
    () => ({
      humidity: undefined,
      lightSchedule: undefined,
      temperature: undefined,
      description: "",
      photos: [],
      tagIds: initialTagIds ?? [],
    }),
    [initialTagIds]
  );

  const handleSubmit = useCallback(
    async (values: IEnvironmentEventFormValues) => {
      const numTemp =
        values.temperature != null && values.temperature !== ""
          ? Number(values.temperature)
          : undefined;
      const numHumidity =
        values.humidity != null && values.humidity !== ""
          ? Number(values.humidity)
          : undefined;
      const numSchedule =
        values.lightSchedule != null && values.lightSchedule !== ""
          ? Number(values.lightSchedule)
          : undefined;
      const payload: IEnvironmentComponent = {
        humidity: numHumidity,
        lightSchedule: numSchedule,
        temperature:
          numTemp != null ? { value: numTemp, unit: ETemperatureUnit.C } : undefined,
        description: values.description?.trim() || undefined,
        photos: values.photos?.length ? values.photos : undefined,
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
    <Formik<IEnvironmentEventFormValues>
      initialValues={initialValues}
      onSubmit={handleSubmit}
      enableReinitialize
    >
      {({ values, handleSubmit, setFieldValue }) => (
        <Form
          id={PLANT_EVENT_FORM_IDS.environment}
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
                  category="environment"
                  value={values.tagIds}
                  onChange={ids => setFieldValue("tagIds", ids)}
                  disabled={isLoading}
                />
              </EventFormTags>
            </AntdForm.Item>
          )}
          <AntdForm.Item
            label="Характеристики"
            style={{ marginBottom: 0 }}
          >
            <Flex vertical gap={8}>
              <Temperature fieldName="temperature" disabled={isLoading} />
              <Humidity fieldName="humidity" disabled={isLoading} />
              <Schedule fieldName="lightSchedule" disabled={isLoading} />
            </Flex>
          </AntdForm.Item>
          <Field name="description">
            {({
              field,
            }: {
              field: { value?: string; name: string };
            }) => (
              <AntdForm.Item label="Описание">
                <Input.TextArea
                  {...field}
                  value={field.value ?? ""}
                  placeholder="Описание условий среды"
                  autoSize={{ minRows: 2, maxRows: 4 }}
                  disabled={isLoading}
                />
              </AntdForm.Item>
            )}
          </Field>
          <AntdForm.Item label="Фото">
            <PhotoController
              photos={values.photos ?? []}
              disabled={isLoading}
              onChange={photos => setFieldValue("photos", photos)}
            />
          </AntdForm.Item>
        </Form>
      )}
    </Formik>
  );
};
