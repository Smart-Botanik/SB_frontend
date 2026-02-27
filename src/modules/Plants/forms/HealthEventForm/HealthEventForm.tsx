import React, { useCallback, useMemo } from "react";

import { Form as AntdForm, Input, Select, Switch } from "antd";
import { Field, Form, Formik } from "formik";
import type { Dayjs } from "dayjs";

import { PLANT_EVENT_FORM_IDS } from "@/core/constants";
import type {
  EHealthAffectedParts,
  EHealthIssueCategory,
  EHealthSeverity,
  IHealthComponent,
} from "@/interfaces";
import { PhotoController } from "@/core/components/molecules/PhotoController/PhotoController";
import { useGetTagsByCategoryQuery } from "@/core/api";

import { EventFormTags } from "../../components/EventFormTags";
import { usePlantEventCreating } from "../../hooks/usePlantEventCreating";
import {
  HEALTH_AFFECTED_PARTS_OPTIONS,
  HEALTH_ISSUE_CATEGORY_OPTIONS,
  HEALTH_SEVERITY_OPTIONS,
} from "./constants";

export interface IHealthEventFormValues {
  issueCategory?: EHealthIssueCategory;
  severity: EHealthSeverity;
  affectedParts?: EHealthAffectedParts;
  symptoms: string;
  treatment?: string;
  isResolved: boolean;
  photos?: IHealthComponent["photos"];
  tagIds: string[];
}

interface HealthEventFormProps {
  plantId: string;
  eventDate: Dayjs;
  tagIds?: string[];
  onSuccess?: () => void;
}

const DEFAULT_SEVERITY: EHealthSeverity = "Medium";

/** Форма добавления события здоровья (PlantEvent type=health). */
export const HealthEventForm: React.FC<HealthEventFormProps> = ({
  plantId,
  eventDate,
  tagIds: initialTagIds,
  onSuccess,
}) => {
  const { createPlantEvent, isLoading } = usePlantEventCreating("health");
  const { data: tagsByCategory = [] } = useGetTagsByCategoryQuery("health");
  const showTags = tagsByCategory.length > 0 || (initialTagIds != null && initialTagIds.length > 0);

  const initialValues = useMemo<IHealthEventFormValues>(
    () => ({
      issueCategory: undefined,
      severity: DEFAULT_SEVERITY,
      affectedParts: undefined,
      symptoms: "",
      treatment: "",
      isResolved: false,
      photos: [],
      tagIds: initialTagIds ?? [],
    }),
    [initialTagIds]
  );

  const handleSubmit = useCallback(
    async (values: IHealthEventFormValues) => {
      if (!values.issueCategory || !values.symptoms?.trim()) return;
      const payload: IHealthComponent = {
        issueCategory: values.issueCategory,
        severity: values.severity,
        affectedParts: values.affectedParts,
        symptoms: values.symptoms.trim(),
        treatment: values.treatment?.trim() || undefined,
        isResolved: values.isResolved,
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
    <Formik<IHealthEventFormValues>
      initialValues={initialValues}
      onSubmit={handleSubmit}
      enableReinitialize
      validate={values => {
        const errors: Partial<Record<keyof IHealthEventFormValues, string>> = {};
        if (!values.issueCategory) {
          errors.issueCategory = "Выберите категорию проблемы";
        }
        if (!values.symptoms?.trim()) {
          errors.symptoms = "Опишите симптомы";
        }
        return errors;
      }}
    >
      {({ values, handleSubmit, setFieldValue }) => (
        <Form
          id={PLANT_EVENT_FORM_IDS.health}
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
                  category="health"
                  value={values.tagIds}
                  onChange={ids => setFieldValue("tagIds", ids)}
                  disabled={isLoading}
                />
              </EventFormTags>
            </AntdForm.Item>
          )}

          <Field name="issueCategory">
            {({
              field,
              meta,
            }: {
              field: { value?: EHealthIssueCategory };
              meta: { error?: string };
            }) => (
              <AntdForm.Item
                label="Категория проблемы"
                validateStatus={meta.error ? "error" : undefined}
                help={meta.error}
              >
                <Select
                  value={field.value}
                  placeholder="Выберите категорию"
                  size="small"
                  style={{ width: "100%" }}
                  disabled={isLoading}
                  onChange={v => setFieldValue("issueCategory", v)}
                  options={HEALTH_ISSUE_CATEGORY_OPTIONS}
                />
              </AntdForm.Item>
            )}
          </Field>

          <Field name="severity">
            {({ field }: { field: { value: EHealthSeverity } }) => (
              <AntdForm.Item label="Степень серьёзности">
                <Select
                  value={field.value}
                  size="small"
                  style={{ width: "100%" }}
                  disabled={isLoading}
                  onChange={v => setFieldValue("severity", v)}
                  options={HEALTH_SEVERITY_OPTIONS}
                />
              </AntdForm.Item>
            )}
          </Field>

          <Field name="affectedParts">
            {({ field }: { field: { value?: EHealthAffectedParts } }) => (
              <AntdForm.Item label="Затронутые части">
                <Select
                  value={field.value}
                  placeholder="Не указано"
                  allowClear
                  size="small"
                  style={{ width: "100%" }}
                  disabled={isLoading}
                  onChange={v => setFieldValue("affectedParts", v)}
                  options={HEALTH_AFFECTED_PARTS_OPTIONS}
                />
              </AntdForm.Item>
            )}
          </Field>

          <Field name="symptoms">
            {({
              field,
              meta,
            }: {
              field: { value?: string; name: string };
              meta: { error?: string };
            }) => (
              <AntdForm.Item
                label="Симптомы"
                validateStatus={meta.error ? "error" : undefined}
                help={meta.error}
              >
                <Input.TextArea
                  {...field}
                  value={field.value ?? ""}
                  placeholder="Опишите симптомы"
                  autoSize={{ minRows: 2, maxRows: 5 }}
                  disabled={isLoading}
                />
              </AntdForm.Item>
            )}
          </Field>

          <Field name="treatment">
            {({
              field,
            }: {
              field: { value?: string; name: string };
            }) => (
              <AntdForm.Item label="Лечение">
                <Input.TextArea
                  {...field}
                  value={field.value ?? ""}
                  placeholder="Что делали / планируете"
                  autoSize={{ minRows: 2, maxRows: 4 }}
                  disabled={isLoading}
                />
              </AntdForm.Item>
            )}
          </Field>

          <Field name="isResolved">
            {({ field }: { field: { value: boolean } }) => (
              <AntdForm.Item label="Проблема решена">
                <Switch
                  checked={field.value}
                  disabled={isLoading}
                  onChange={v => setFieldValue("isResolved", v)}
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
