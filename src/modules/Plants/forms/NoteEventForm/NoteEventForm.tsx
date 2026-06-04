import React, { useCallback, useEffect, useState } from "react";

import { observer } from "mobx-react-lite";

import { Form as AntdForm, Input, message } from "antd";
import type { Dayjs } from "dayjs";

import { EventFormTags } from "../../components/EventFormTags";
import { PlantEventRegistryFields } from "../../components/PlantEventRegistryFields";
import { usePlantEventFormSubmit } from "../../hooks/usePlantEventFormSubmit";

import type { INoteComponent } from "@/interfaces";

import { useTagsByCategory } from "@/core/hooks";
import { CLIMATE_OBSERVATION_PROFILE_KEY } from "@/core/constants/plantEventRegistry";
import { PLANT_EVENT_FORM_IDS } from "@/core/constants";

const NOTE_FIELD_IDS = ["plant.climate.notes"];

interface NoteEventFormProps {
  plantId: string;
  eventDate: Dayjs;
  tagIds?: string[];
  onSuccess?: () => void;
}

/** Заметка: climate.notes через registry (fallback — title/description в legacy). */
export const NoteEventForm: React.FC<NoteEventFormProps> = observer(function NoteEventForm({
  plantId,
  eventDate,
  tagIds: initialTagIds,
  onSuccess,
}) {
  const { data: tagsByCategory = [] } = useTagsByCategory("note");
  const [tagIds, setTagIds] = useState<string[]>(initialTagIds ?? []);
  const [title, setTitle] = useState("");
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
    eventType: "note",
    plantId,
    eventDate,
    registryFieldIds: NOTE_FIELD_IDS,
  });

  useEffect(() => {
    setTagIds(initialTagIds ?? []);
  }, [initialTagIds]);

  useEffect(() => {
    if (!isRegistryReady) {
      return;
    }
    const notes = [title.trim(), description.trim()].filter(Boolean).join(": ");
    setFieldValue("plant.climate.notes", { value: notes });
  }, [description, isRegistryReady, setFieldValue, title]);

  const showTags = tagsByCategory.length > 0 || (initialTagIds != null && initialTagIds.length > 0);

  const handleSubmit = useCallback(
    async (event: React.FormEvent) => {
      event.preventDefault();

      const legacyPayload: INoteComponent = {
        title: title.trim() || undefined,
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
        message.error("Не удалось сохранить заметку");
      }
    },
    [description, onSuccess, submitEvent, tagIds, title],
  );

  return (
    <form id={PLANT_EVENT_FORM_IDS.note} onSubmit={handleSubmit}>
      {showTags ? (
        <AntdForm.Item label="Теги" style={{ marginBottom: 24 }}>
          <EventFormTags>
            <EventFormTags.Static
              category="note"
              value={tagIds}
              onChange={setTagIds}
              disabled={isSubmitting}
            />
          </EventFormTags>
        </AntdForm.Item>
      ) : null}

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
      ) : (
        <>
          <AntdForm.Item label="Заголовок">
            <Input
              value={title}
              disabled={isSubmitting}
              onChange={event => setTitle(event.target.value)}
            />
          </AntdForm.Item>
          <AntdForm.Item label="Описание">
            <Input.TextArea
              value={description}
              disabled={isSubmitting}
              autoSize={{ minRows: 3, maxRows: 6 }}
              onChange={event => setDescription(event.target.value)}
            />
          </AntdForm.Item>
        </>
      )}
    </form>
  );
});
