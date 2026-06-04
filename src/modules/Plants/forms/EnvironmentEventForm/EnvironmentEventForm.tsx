import React, { useCallback, useEffect, useState } from "react";

import { observer } from "mobx-react-lite";

import { Form as AntdForm, message } from "antd";
import type { Dayjs } from "dayjs";

import { EventFormTags } from "../../components/EventFormTags";
import { PlantEventRegistryFields } from "../../components/PlantEventRegistryFields";
import { usePlantEventFormSubmit } from "../../hooks/usePlantEventFormSubmit";

import type { IEnvironmentComponent } from "@/interfaces";

import { useTagsByCategory } from "@/core/hooks";
import { PhotoController } from "@/core/components/molecules/PhotoController/PhotoController";
import { CLIMATE_OBSERVATION_PROFILE_KEY } from "@/core/constants/plantEventRegistry";
import { PLANT_EVENT_FORM_IDS } from "@/core/constants";

export interface IEnvironmentEventFormValues {
  tagIds: string[];
}

interface EnvironmentEventFormProps {
  plantId: string;
  eventDate: Dayjs;
  tagIds?: string[];
  onSuccess?: () => void;
}

/** Событие среды: registry climate.observation.event.v1 + фото в _legacy. */
export const EnvironmentEventForm: React.FC<EnvironmentEventFormProps> = observer(
  function EnvironmentEventForm({ plantId, eventDate, tagIds: initialTagIds, onSuccess }) {
    const { data: tagsByCategory = [] } = useTagsByCategory("environment");
    const [tagIds, setTagIds] = useState<string[]>(initialTagIds ?? []);
    const [photos, setPhotos] = useState<IEnvironmentComponent["photos"]>([]);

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
      eventType: "environment",
      plantId,
      eventDate,
    });

    useEffect(() => {
      setTagIds(initialTagIds ?? []);
    }, [initialTagIds]);

    const showTags = tagsByCategory.length > 0 || (initialTagIds != null && initialTagIds.length > 0);

    const handleSubmit = useCallback(
      async (event: React.FormEvent) => {
        event.preventDefault();

        const legacyPayload: IEnvironmentComponent = {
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
          message.error("Не удалось сохранить событие среды");
        }
      },
      [onSuccess, photos, submitEvent, tagIds],
    );

    return (
      <form id={PLANT_EVENT_FORM_IDS.environment} onSubmit={handleSubmit}>
        {showTags ? (
          <AntdForm.Item label="Теги" style={{ marginBottom: 24 }}>
            <EventFormTags>
              <EventFormTags.Static
                category="environment"
                value={tagIds}
                onChange={setTagIds}
                disabled={isSubmitting}
              />
            </EventFormTags>
          </AntdForm.Item>
        ) : null}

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

        <AntdForm.Item label="Фото" style={{ marginTop: 16 }}>
          <PhotoController
            photos={photos ?? []}
            disabled={isSubmitting}
            onChange={setPhotos}
          />
        </AntdForm.Item>
      </form>
    );
  },
);
