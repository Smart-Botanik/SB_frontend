import { useCallback } from "react";

import type { Dayjs } from "dayjs";

import type { EPlantEventType, IPlantEvent } from "@/interfaces";

import {
  buildNormalizedValuesJson,
  createDefaultFieldInput,
} from "@growing/contracts";

import { buildRegistryPreview } from "@/core/api/registryProfilesApi";
import { plantEventRegistryConfig } from "@/core/constants/plantEventRegistry";
import { useCreateNestPlantEvent, useRegistryProfileForm } from "@/core/hooks";
import {
  buildNestPlantEventPayload,
  resolveActionPathForEventType,
} from "@/core/utils/plantEventNestPayloadBuilder";

type UsePlantEventFormSubmitParams = {
  eventType: EPlantEventType;
  plantId: string;
  eventDate: Dayjs;
  /** When set, only these registry fieldIds are shown (e.g. note → climate.notes only). */
  registryFieldIds?: string[];
};

export function usePlantEventFormSubmit({
  eventType,
  plantId,
  eventDate,
  registryFieldIds,
}: UsePlantEventFormSubmitParams) {
  const registryConfig = plantEventRegistryConfig(eventType);
  const profileKey = registryConfig?.profileKey ?? "";

  const registryForm = useRegistryProfileForm({
    profileKey,
    entity: "Plant",
    enabled: Boolean(profileKey),
  });

  const { createNestPlantEvent, isCreating: isNestCreating } = useCreateNestPlantEvent();

  const formFields = registryFieldIds?.length
    ? registryForm.formFields.filter(field => registryFieldIds.includes(field.fieldId))
    : registryForm.formFields;

  const numericFields = formFields.filter(field => field.valueType === "number");

  const submitEvent = useCallback(
    async (params: {
      plantId?: string;
      tagIds?: string[];
      legacyPayload?: IPlantEvent["payload"];
    }): Promise<boolean> => {
      const targetPlantId = params.plantId ?? plantId;
      const tagIds = params.tagIds ?? [];
      const timestamp = eventDate.toISOString();

      if (registryForm.isReady && registryConfig && formFields.length > 0) {
        const normalized = buildNormalizedValuesJson(
          formFields.map(field => ({
            field: {
              fieldId: field.fieldId,
              valueType: field.valueType,
              unit: field.unit,
              fieldPatternKey: field.fieldPatternKey,
              formatJson: field.formatJson,
              constraintsJson: field.constraintsJson,
            },
            pattern: field.pattern,
            input:
              registryForm.fieldInputs[field.fieldId] ?? createDefaultFieldInput(field),
            required: field.required,
          })),
        );

        if (normalized.errors.length > 0) {
          registryForm.applyValidationErrors(normalized.errors);
          return false;
        }

        const preview = await buildRegistryPreview({
          profileKey: registryConfig.profileKey,
          valuesJson: normalized.valuesJson,
        });

        if (preview.errors.length > 0) {
          registryForm.applyValidationErrors(
            preview.errors.flatMap(error =>
              error.fieldId
                ? [
                    {
                      fieldId: error.fieldId,
                      code: error.code as import("@growing/contracts").RegistryValuesBuildError["code"],
                      message: error.message,
                    },
                  ]
                : [],
            ),
          );
          return false;
        }

        const envelope: Record<string, unknown> = {
          ...preview.payload,
          timestamp,
          ...(tagIds.length ? { tagIds } : {}),
        };

        if (params.legacyPayload != null) {
          envelope._legacy = {
            type: eventType,
            ...(tagIds.length ? { tagIds } : {}),
            payload: params.legacyPayload,
          };
        }

        await createNestPlantEvent({
          plantId: targetPlantId,
          actionPath: registryConfig.actionPath,
          payloadJson: JSON.stringify(envelope),
        });
        return true;
      }

      const actionPath = registryConfig?.actionPath ?? resolveActionPathForEventType(eventType);
      const payload = buildNestPlantEventPayload({
        type: eventType,
        eventDate: timestamp,
        payload: params.legacyPayload,
        tagIds,
      });

      await createNestPlantEvent({
        plantId: targetPlantId,
        actionPath,
        payloadJson: JSON.stringify(payload),
      });
      return true;
    },
    [
      createNestPlantEvent,
      eventDate,
      eventType,
      formFields,
      plantId,
      registryConfig,
      registryForm,
    ],
  );

  return {
    registryConfig,
    profileKey,
    formFields,
    numericFields,
    fieldInputs: registryForm.fieldInputs,
    fieldErrors: registryForm.fieldErrors,
    setFieldValue: registryForm.setFieldValue,
    buildPreviewPayload: registryForm.buildPreviewPayload,
    isRegistryReady: registryForm.isReady,
    isRegistryLoading: registryForm.isLoading,
    submitEvent,
    isSubmitting: isNestCreating,
  };
}
