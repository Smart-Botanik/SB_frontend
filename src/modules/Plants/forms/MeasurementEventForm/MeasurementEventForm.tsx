import React, { useCallback, useMemo } from "react";

import { Form as AntdForm, Input, InputNumber } from "antd";
import { Field, Form, Formik } from "formik";

import { EventFormTags } from "../../components/EventFormTags";
import { usePlantEventCreating } from "../../hooks/usePlantEventCreating";
import { Height } from "../../Note/components/molecules/Statistics/Height";

import type { IMeasurementComponent } from "@/interfaces";
import type { Dayjs } from "dayjs";

import { useGetTagsByCategoryQuery } from "@/core/api";
import { PLANT_EVENT_FORM_IDS } from "@/core/constants";


export interface IMeasurementEventFormValues {
  height?: number | string;
  description?: string;
  tagIds: string[];
}

interface MeasurementEventFormProps {
  plantId: string;
  eventDate: Dayjs;
  tagIds?: string[];
  onSuccess?: () => void;
}

/** Форма добавления события замеров (PlantEvent type=measurement). */
export const MeasurementEventForm: React.FC<MeasurementEventFormProps> = ({
  plantId,
  eventDate,
  tagIds: initialTagIds,
  onSuccess,
}) => {
  const { createPlantEvent, isLoading } = usePlantEventCreating("measurement");
  const { data: tagsByCategory = [] } = useGetTagsByCategoryQuery("measurement");
  const showTags = tagsByCategory.length > 0 || (initialTagIds != null && initialTagIds.length > 0);

  const initialValues = useMemo<IMeasurementEventFormValues>(
    () => ({
      height: undefined,
      description: "",
      tagIds: initialTagIds ?? [],
    }),
    [initialTagIds]
  );

  const handleSubmit = useCallback(
    async (values: IMeasurementEventFormValues) => {
      const heightNum =
        values.height != null && values.height !== ""
          ? Number(values.height)
          : undefined;
      if (heightNum == null || Number.isNaN(heightNum)) {
        return;
      }
      const payload: IMeasurementComponent = {
        height: heightNum,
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
    <Formik<IMeasurementEventFormValues>
      initialValues={initialValues}
      onSubmit={handleSubmit}
      enableReinitialize
      validate={values => {
        const errors: Partial<Record<keyof IMeasurementEventFormValues, string>> = {};
        const h = values.height;
        if (h == null || h === "" || Number.isNaN(Number(h))) {
          errors.height = "Укажите высоту";
        }
        return errors;
      }}
    >
      {({ values, handleSubmit, setFieldValue }) => (
        <Form
          id={PLANT_EVENT_FORM_IDS.measurement}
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
                  category="measurement"
                  value={values.tagIds}
                  onChange={ids => setFieldValue("tagIds", ids)}
                  disabled={isLoading}
                />
              </EventFormTags>
            </AntdForm.Item>
          )}
          <Field name="height">
            {({
              field,
              meta,
            }: {
              field: { value?: number | string };
              meta: { error?: string };
            }) => {
              const heightNum =
                field.value != null && field.value !== ""
                  ? Number(field.value)
                  : NaN;
              const isValidHeight = !Number.isNaN(heightNum) && heightNum >= 0;
              return (
                <AntdForm.Item
                  label="Высота"
                  validateStatus={meta.error ? "error" : undefined}
                  help={meta.error}
                >
                  {isValidHeight && <Height height={heightNum} />}
                  <InputNumber
                    value={field.value}
                    placeholder="Высота"
                    min={0}
                    step={0.5}
                    size="small"
                    style={{ width: "100%", marginTop: isValidHeight ? 8 : 0 }}
                    disabled={isLoading}
                    onChange={v => setFieldValue("height", v)}
                  />
                </AntdForm.Item>
              );
            }}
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
                  placeholder="Описание замеров"
                  autoSize={{ minRows: 2, maxRows: 4 }}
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
