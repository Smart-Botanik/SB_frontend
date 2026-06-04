import React, { useCallback, useEffect, useState } from "react";

import { observer } from "mobx-react-lite";

import { Form as AntdForm, Input, Select, message } from "antd";
import type { Dayjs } from "dayjs";

import { EventFormTags } from "../../components/EventFormTags";
import { trainingLabels } from "../../components/eventFormFields";
import { PlantEventRegistryFields } from "../../components/PlantEventRegistryFields";
import { usePlantEventFormSubmit } from "../../hooks/usePlantEventFormSubmit";

import type { ITrainingComponent } from "@/interfaces";

import { useTagsByCategory } from "@/core/hooks";
import { ETrainingType } from "@/core/enums";
import { CLIMATE_OBSERVATION_PROFILE_KEY } from "@/core/constants/plantEventRegistry";
import { PLANT_EVENT_FORM_IDS } from "@/core/constants";

const TRAINING_NOTE_FIELD_IDS = ["plant.climate.notes"];

interface TrainingEventFormProps {
  plantId: string;
  eventDate: Dayjs;
  tagIds?: string[];
  onSuccess?: () => void;
}

/** Тренировка: climate.notes (registry) + техника в legacy. */
export const TrainingEventForm: React.FC<TrainingEventFormProps> = observer(function TrainingEventForm({
  plantId,
  eventDate,
  tagIds: initialTagIds,
  onSuccess,
}) {
  const { data: tagsByCategory = [] } = useTagsByCategory("training");
  const [tagIds, setTagIds] = useState<string[]>(initialTagIds ?? []);
  const [technique, setTechnique] = useState<ETrainingType | undefined>();
  const [description, setDescription] = useState("");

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
    eventType: "training",
    plantId,
    eventDate,
    registryFieldIds: TRAINING_NOTE_FIELD_IDS,
  });

  useEffect(() => {
    setTagIds(initialTagIds ?? []);
  }, [initialTagIds]);

  useEffect(() => {
    if (!isRegistryReady || !technique) {
      return;
    }
    const notes = [trainingLabels[technique], description.trim()].filter(Boolean).join(" — ");
    setFieldValue("plant.climate.notes", { value: `Training: ${notes}` });
  }, [description, isRegistryReady, setFieldValue, technique]);

  const showTags = tagsByCategory.length > 0 || (initialTagIds != null && initialTagIds.length > 0);

  const handleSubmit = useCallback(
    async (event: React.FormEvent) => {
      event.preventDefault();

      if (!technique) {
        message.error("Выберите технику");
        return;
      }

      const legacyPayload: ITrainingComponent = {
        technique,
        description: description.trim() || undefined,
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
        message.error("Не удалось сохранить тренировку");
      }
    },
    [description, onSuccess, submitEvent, tagIds, technique],
  );

  return (
    <form id={PLANT_EVENT_FORM_IDS.training} onSubmit={handleSubmit}>
      {showTags ? (
        <AntdForm.Item label="Теги" style={{ marginBottom: 24 }}>
          <EventFormTags>
            <EventFormTags.Static
              category="training"
              value={tagIds}
              onChange={setTagIds}
              disabled={isSubmitting}
            />
          </EventFormTags>
        </AntdForm.Item>
      ) : null}

      <AntdForm.Item label="Техника" required>
        <Select
          value={technique}
          placeholder="Выберите технику"
          disabled={isSubmitting}
          style={{ width: "100%" }}
          options={Object.entries(trainingLabels).map(([value, label]) => ({
            value,
            label,
          }))}
          onChange={value => setTechnique(value as ETrainingType)}
        />
      </AntdForm.Item>

      <AntdForm.Item label="Описание">
        <Input.TextArea
          value={description}
          disabled={isSubmitting}
          autoSize={{ minRows: 2, maxRows: 4 }}
          onChange={event => setDescription(event.target.value)}
        />
      </AntdForm.Item>

      {isRegistryReady ? (
        <PlantEventRegistryFields
          profileKey={CLIMATE_OBSERVATION_PROFILE_KEY}
          formFields={formFields}
          fieldInputs={fieldInputs}
          fieldErrors={fieldErrors}
          disabled={isSubmitting}
          isLoading={isRegistryLoading}
          isReady={isRegistryReady}
          onChange={setFieldValue}
        />
      ) : null}
    </form>
  );
});
