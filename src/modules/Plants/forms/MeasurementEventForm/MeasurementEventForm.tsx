import React, { useCallback, useEffect, useState } from "react";

import { observer } from "mobx-react-lite";

import { Form as AntdForm, Input, message } from "antd";
import type { Dayjs } from "dayjs";

import { EventFormTags } from "../../components/EventFormTags";
import { PlantEventRegistryFields } from "../../components/PlantEventRegistryFields";
import { usePlantEventFormSubmit } from "../../hooks/usePlantEventFormSubmit";

import { useTagsByCategory } from "@/core/hooks";
import { SIZE_OBSERVATION_PROFILE_KEY } from "@/core/constants/plantEventRegistry";
import { PLANT_EVENT_FORM_IDS } from "@/core/constants";

const HEIGHT_FIELD_ID = "plant.observation.height_mm";

interface MeasurementEventFormProps {
  plantId: string;
  eventDate: Dayjs;
  tagIds?: string[];
  onSuccess?: () => void;
}

/** Замеры: registry size.observation.event.v1 (рост мм); без seed — legacy height (см). */
export const MeasurementEventForm: React.FC<MeasurementEventFormProps> = observer(
  function MeasurementEventForm({ plantId, eventDate, tagIds: initialTagIds, onSuccess }) {
    const { data: tagsByCategory = [] } = useTagsByCategory("measurement");
    const [tagIds, setTagIds] = useState<string[]>(initialTagIds ?? []);
    const [description, setDescription] = useState("");
    const [heightCm, setHeightCm] = useState<number | null>(null);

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
      eventType: "measurement",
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
      const notesField = formFields.find(field => field.fieldId === "plant.observation.notes");
      if (notesField) {
        setFieldValue(notesField.fieldId, { value: description });
      }
    }, [description, formFields, isRegistryReady, setFieldValue]);

    const showTags = tagsByCategory.length > 0 || (initialTagIds != null && initialTagIds.length > 0);

    const handleSubmit = useCallback(
      async (event: React.FormEvent) => {
        event.preventDefault();

        if (!isRegistryReady && (heightCm == null || Number.isNaN(heightCm))) {
          message.error("Укажите рост в см");
          return;
        }

        try {
          const legacyPayload = !isRegistryReady
            ? {
                height: heightCm ?? undefined,
                description: description.trim() || undefined,
              }
            : { description: description.trim() || undefined };

          const ok = await submitEvent({
            tagIds,
            legacyPayload,
          });
          if (!ok) {
            message.error("Проверьте значения полей");
            return;
          }
          onSuccess?.();
        } catch (error) {
          console.error(error);
          message.error("Не удалось сохранить замер");
        }
      },
      [description, heightCm, isRegistryReady, onSuccess, submitEvent, tagIds],
    );

    return (
      <form id={PLANT_EVENT_FORM_IDS.measurement} onSubmit={handleSubmit}>
        {showTags ? (
          <AntdForm.Item label="Теги" style={{ marginBottom: 24 }}>
            <EventFormTags>
              <EventFormTags.Static
                category="measurement"
                value={tagIds}
                onChange={setTagIds}
                disabled={isSubmitting}
              />
            </EventFormTags>
          </AntdForm.Item>
        ) : null}

        <PlantEventRegistryFields
          profileKey={SIZE_OBSERVATION_PROFILE_KEY}
          formFields={formFields}
          fieldInputs={fieldInputs}
          fieldErrors={fieldErrors}
          disabled={isSubmitting}
          isLoading={isRegistryLoading}
          isReady={isRegistryReady}
          onChange={setFieldValue}
        />

        {!isRegistryReady ? (
          <>
            <AntdForm.Item label="Рост (см)" required style={{ marginTop: 16 }}>
              <Input
                type="number"
                min={0}
                step={0.1}
                value={heightCm ?? ""}
                disabled={isSubmitting}
                onChange={event => {
                  const raw = event.target.value;
                  setHeightCm(raw === "" ? null : Number(raw));
                }}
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
          </>
        ) : null}
      </form>
    );
  },
);
