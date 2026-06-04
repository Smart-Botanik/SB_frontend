import React, { useCallback, useEffect, useState } from "react";

import { observer } from "mobx-react-lite";

import { Form as AntdForm, Input, Select, Switch, message } from "antd";
import type { Dayjs } from "dayjs";

import { EventFormTags } from "../../components/EventFormTags";
import { PlantEventRegistryFields } from "../../components/PlantEventRegistryFields";
import { usePlantEventFormSubmit } from "../../hooks/usePlantEventFormSubmit";

import {
  HEALTH_AFFECTED_PARTS_OPTIONS,
  HEALTH_ISSUE_CATEGORY_OPTIONS,
  HEALTH_SEVERITY_OPTIONS,
} from "./constants";

import type {
  EHealthAffectedParts,
  EHealthIssueCategory,
  IHealthComponent,
} from "@/interfaces";
import { EHealthSeverity } from "@/interfaces";

import { useTagsByCategory } from "@/core/hooks";
import { PhotoController } from "@/core/components/molecules/PhotoController/PhotoController";
import { HEALTH_TREATMENT_PROFILE_KEY } from "@/core/constants/plantEventRegistry";
import { PLANT_EVENT_FORM_IDS } from "@/core/constants";

interface HealthEventFormProps {
  plantId: string;
  eventDate: Dayjs;
  tagIds?: string[];
  onSuccess?: () => void;
}

/** Здоровье: registry treatment.* + severity/parts/photos в _legacy. */
export const HealthEventForm: React.FC<HealthEventFormProps> = observer(function HealthEventForm({
  plantId,
  eventDate,
  tagIds: initialTagIds,
  onSuccess,
}) {
  const { data: tagsByCategory = [] } = useTagsByCategory("health");
  const [tagIds, setTagIds] = useState<string[]>(initialTagIds ?? []);
  const [issueCategory, setIssueCategory] = useState<EHealthIssueCategory | undefined>();
  const [severity, setSeverity] = useState<EHealthSeverity>(EHealthSeverity.Medium);
  const [affectedParts, setAffectedParts] = useState<EHealthAffectedParts | undefined>();
  const [symptoms, setSymptoms] = useState("");
  const [treatment, setTreatment] = useState("");
  const [isResolved, setIsResolved] = useState(false);
  const [photos, setPhotos] = useState<IHealthComponent["photos"]>([]);

  const {
    formFields,
    fieldInputs,
    fieldErrors,
    setFieldValue,
    isRegistryReady,
    isRegistryLoading,
    submitEvent,
    isSubmitting,
  } = usePlantEventFormSubmit({
    eventType: "health",
    plantId,
    eventDate,
  });

  useEffect(() => {
    setTagIds(initialTagIds ?? []);
  }, [initialTagIds]);

  useEffect(() => {
    if (!isRegistryReady) {
      return;
    }
    if (issueCategory) {
      setFieldValue("plant.treatment.product", { value: issueCategory });
    }
    setFieldValue("plant.treatment.method", { value: treatment.trim() });
    const notes = [
      symptoms.trim(),
      `severity: ${severity}`,
      affectedParts ? `parts: ${affectedParts}` : "",
      isResolved ? "resolved" : "",
    ]
      .filter(Boolean)
      .join(" · ");
    setFieldValue("plant.treatment.notes", { value: notes });
  }, [
    affectedParts,
    isRegistryReady,
    isResolved,
    issueCategory,
    setFieldValue,
    severity,
    symptoms,
    treatment,
  ]);

  const showTags = tagsByCategory.length > 0 || (initialTagIds != null && initialTagIds.length > 0);

  const handleSubmit = useCallback(
    async (event: React.FormEvent) => {
      event.preventDefault();

      if (!issueCategory || !symptoms.trim()) {
        message.error("Укажите категорию и симптомы");
        return;
      }

      const legacyPayload: IHealthComponent = {
        issueCategory,
        severity,
        affectedParts,
        symptoms: symptoms.trim(),
        treatment: treatment.trim() || undefined,
        isResolved,
        photos: photos?.length ? photos : undefined,
      };

      try {
        const ok = await submitEvent({ tagIds, legacyPayload });
        if (!ok) {
          message.error("Проверьте значения полей");
          return;
        }
        onSuccess?.();
      } catch (error) {
        console.error(error);
        message.error("Не удалось сохранить событие здоровья");
      }
    },
    [
      affectedParts,
      issueCategory,
      isResolved,
      onSuccess,
      photos,
      severity,
      submitEvent,
      symptoms,
      tagIds,
      treatment,
    ],
  );

  return (
    <form id={PLANT_EVENT_FORM_IDS.health} onSubmit={handleSubmit}>
      {showTags ? (
        <AntdForm.Item label="Теги" style={{ marginBottom: 24 }}>
          <EventFormTags>
            <EventFormTags.Static
              category="health"
              value={tagIds}
              onChange={setTagIds}
              disabled={isSubmitting}
            />
          </EventFormTags>
        </AntdForm.Item>
      ) : null}

      {isRegistryReady ? (
        <PlantEventRegistryFields
          profileKey={HEALTH_TREATMENT_PROFILE_KEY}
          formFields={formFields}
          fieldInputs={fieldInputs}
          fieldErrors={fieldErrors}
          disabled={isSubmitting}
          isLoading={isRegistryLoading}
          isReady={isRegistryReady}
          onChange={setFieldValue}
        />
      ) : null}

      <AntdForm.Item label="Категория проблемы" required style={{ marginTop: isRegistryReady ? 16 : 0 }}>
        <Select
          value={issueCategory}
          placeholder="Выберите категорию"
          disabled={isSubmitting}
          style={{ width: "100%" }}
          options={HEALTH_ISSUE_CATEGORY_OPTIONS}
          onChange={setIssueCategory}
        />
      </AntdForm.Item>

      <AntdForm.Item label="Степень серьёзности">
        <Select
          value={severity}
          disabled={isSubmitting}
          style={{ width: "100%" }}
          options={HEALTH_SEVERITY_OPTIONS}
          onChange={setSeverity}
        />
      </AntdForm.Item>

      <AntdForm.Item label="Затронутые части">
        <Select
          value={affectedParts}
          allowClear
          placeholder="Не указано"
          disabled={isSubmitting}
          style={{ width: "100%" }}
          options={HEALTH_AFFECTED_PARTS_OPTIONS}
          onChange={setAffectedParts}
        />
      </AntdForm.Item>

      {!isRegistryReady ? (
        <>
          <AntdForm.Item label="Симптомы" required>
            <Input.TextArea
              value={symptoms}
              disabled={isSubmitting}
              autoSize={{ minRows: 2, maxRows: 5 }}
              onChange={event => setSymptoms(event.target.value)}
            />
          </AntdForm.Item>
          <AntdForm.Item label="Лечение">
            <Input.TextArea
              value={treatment}
              disabled={isSubmitting}
              autoSize={{ minRows: 2, maxRows: 4 }}
              onChange={event => setTreatment(event.target.value)}
            />
          </AntdForm.Item>
        </>
      ) : (
        <AntdForm.Item label="Симптомы (кратко)" required>
          <Input.TextArea
            value={symptoms}
            disabled={isSubmitting}
            autoSize={{ minRows: 2, maxRows: 3 }}
            onChange={event => setSymptoms(event.target.value)}
          />
        </AntdForm.Item>
      )}

      {isRegistryReady ? (
        <AntdForm.Item label="Лечение (метод)">
          <Input.TextArea
            value={treatment}
            disabled={isSubmitting}
            autoSize={{ minRows: 2, maxRows: 3 }}
            onChange={event => setTreatment(event.target.value)}
          />
        </AntdForm.Item>
      ) : null}

      <AntdForm.Item label="Проблема решена">
        <Switch checked={isResolved} disabled={isSubmitting} onChange={setIsResolved} />
      </AntdForm.Item>

      <AntdForm.Item label="Фото">
        <PhotoController photos={photos ?? []} disabled={isSubmitting} onChange={setPhotos} />
      </AntdForm.Item>
    </form>
  );
});
