import React, { useCallback, useEffect, useMemo, useState } from "react";

import { observer } from "mobx-react-lite";

import { UxRegistryProfileValuesForm, UxWateringFormPresentation } from "@growing/ui";
import type { UxWateringFormValue } from "@growing/ui";
import { Alert, Form as AntdForm, message } from "antd";
import type { Dayjs } from "dayjs";

import { EventFormTags } from "../../components/EventFormTags";
import {
  mapUxNutrientsToWateringPayload,
  NUTRIENT_UNIT_OPTIONS,
  WATERING_FORM_LABELS,
} from "../../components/eventFormFields/WateringField/wateringFieldMappers";
import { useWateringCatalogPicker } from "../../hooks/useWateringCatalogPicker";

import { PLANT_EVENT_FORM_IDS } from "@/core/constants";
import {
  WATERING_EVENT_ACTION_PATH,
  WATERING_EVENT_PROFILE_KEY,
  WATERING_NUTRIENTS_FIELD_ID,
} from "@/core/constants/plantWateringRegistry";
import { useCreateNestPlantEvent, useRegistryProfileForm } from "@/core/hooks";

export interface IWateringEventFormValues {
  tagIds: string[];
}

interface WateringEventFormProps {
  plantId: string;
  eventDate: Dayjs;
  tagIds?: string[];
  onSuccess?: () => void;
}

const emptyNutrientsValue = (): UxWateringFormValue => ({
  solution: {},
  drainage: {},
  nutrients: [],
});

/** Форма полива: registry semantic controllers (pH/ppm) + nutrients picker. */
export const WateringEventForm: React.FC<WateringEventFormProps> = observer(function WateringEventForm({
  plantId,
  eventDate,
  tagIds: initialTagIds,
  onSuccess,
}: WateringEventFormProps) {
  const { createNestPlantEvent, isCreating } = useCreateNestPlantEvent();
  const { productsModalConfig, productCardLabels } = useWateringCatalogPicker(true);
  const [tagIds, setTagIds] = useState<string[]>(initialTagIds ?? []);
  const [nutrientsValue, setNutrientsValue] = useState<UxWateringFormValue>(emptyNutrientsValue);

  const {
    numericFields,
    fieldInputs,
    fieldErrors,
    setFieldValue,
    buildPreviewPayload,
    isLoading: isProfileLoading,
    isReady: isProfileReady,
  } = useRegistryProfileForm({
    profileKey: WATERING_EVENT_PROFILE_KEY,
    enabled: true,
  });

  useEffect(() => {
    setTagIds(initialTagIds ?? []);
  }, [initialTagIds]);

  useEffect(() => {
    setFieldValue(WATERING_NUTRIENTS_FIELD_ID, {
      value: mapUxNutrientsToWateringPayload(nutrientsValue.nutrients),
    });
  }, [nutrientsValue.nutrients, setFieldValue]);

  const hasNutrients = nutrientsValue.nutrients.length > 0;

  const handleSubmit = useCallback(
    async (event: React.FormEvent) => {
      event.preventDefault();

      if (!isProfileReady) {
        message.error("Профиль watering.event.v1 недоступен. Запустите seed registry.");
        return;
      }

      try {
        const preview = await buildPreviewPayload();
        if (preview.errors.length > 0) {
          message.error("Проверьте значения полей");
          return;
        }

        await createNestPlantEvent({
          plantId,
          actionPath: WATERING_EVENT_ACTION_PATH,
          payloadJson: JSON.stringify({
            ...preview.payload,
            timestamp: eventDate.toISOString(),
            ...(tagIds.length ? { tagIds } : {}),
          }),
        });
        onSuccess?.();
      } catch (error) {
        console.error(error);
        message.error("Не удалось сохранить событие полива");
      }
    },
    [
      buildPreviewPayload,
      createNestPlantEvent,
      eventDate,
      isProfileReady,
      onSuccess,
      plantId,
      tagIds,
    ],
  );

  const profileHint = useMemo(() => {
    if (isProfileLoading) {
      return "Загрузка профиля полей…";
    }
    if (!isProfileReady) {
      return "Профиль watering.event.v1 недоступен — выполните seed registry в backend_nest.";
    }
    return null;
  }, [isProfileLoading, isProfileReady]);

  return (
    <form id={PLANT_EVENT_FORM_IDS.watering} onSubmit={handleSubmit}>
      <AntdForm.Item label="Теги" style={{ marginBottom: 24 }}>
        <EventFormTags>
          <EventFormTags.ReactiveTag label="Полив" active={!hasNutrients} activeColor="blue" />
          <EventFormTags.ReactiveTag
            label="Удобрения"
            active={hasNutrients}
            activeColor="purple"
          />
          <EventFormTags.Static
            category="watering"
            value={tagIds}
            onChange={setTagIds}
            disabled={isCreating}
            showDivider
          />
        </EventFormTags>
      </AntdForm.Item>

      {profileHint ? (
        <Alert
          type={isProfileReady ? "info" : "warning"}
          showIcon
          style={{ marginBottom: 16 }}
          message={profileHint}
        />
      ) : null}

      {isProfileReady ? (
        <UxRegistryProfileValuesForm
          fields={numericFields}
          values={fieldInputs}
          fieldErrors={fieldErrors}
          disabled={isCreating}
          showFieldMetaTags={false}
          showFieldIds={false}
          onChange={(fieldId, next) => setFieldValue(fieldId, next)}
        />
      ) : null}

      <div style={{ marginTop: 16 }}>
        <UxWateringFormPresentation
          value={nutrientsValue}
          onChange={setNutrientsValue}
          disabled={isCreating}
          labels={WATERING_FORM_LABELS}
          nutrientUnitOptions={NUTRIENT_UNIT_OPTIONS}
          productCardLabels={productCardLabels}
          productsModal={productsModalConfig}
          visibleSections={{ solution: false, drainage: false, nutrients: true }}
        />
      </div>
    </form>
  );
});
