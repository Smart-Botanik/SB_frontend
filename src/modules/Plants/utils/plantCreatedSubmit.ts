import {
  buildNormalizedValuesJson,
  createDefaultFieldInput,
  type RegistryFieldInputValue,
  type RegistryValuesBuildError,
} from "@growing/contracts";
import { registryProfileFormSessionKey } from "@growing/mst-models";
import type { UxRegistryProfileFieldRow } from "@growing/ui";

import {
  PLANT_CREATED_ACTION_PATH,
  PLANT_CREATED_NAME_FIELD_ID,
  PLANT_CREATED_PROFILE_KEY,
} from "@/core/constants/plantCreatedRegistry";
import type { TRootMstStore } from "@/core/store-mst/rootStore";

type BuildPlantCreatedPayloadParams = {
  plantName: string;
  isProfileReady: boolean;
  formFields: UxRegistryProfileFieldRow[];
  fieldInputs: Record<string, RegistryFieldInputValue>;
  buildPreviewPayload: () => Promise<{
    payload: Record<string, unknown>;
    errors: Array<{ fieldId?: string | null; code: string; message: string }>;
  }>;
};

export type PlantCreatedPayloadResult = {
  payload: Record<string, unknown>;
  previewErrors: Array<{ fieldId?: string | null; code: string; message: string }>;
};

export async function buildPlantCreatedEventPayload({
  plantName,
  isProfileReady,
  formFields,
  fieldInputs,
  buildPreviewPayload,
}: BuildPlantCreatedPayloadParams): Promise<PlantCreatedPayloadResult> {
  const name = plantName.trim();
  let payload: Record<string, unknown> = { name };
  let previewErrors: PlantCreatedPayloadResult["previewErrors"] = [];

  if (isProfileReady) {
    const preview = await buildPreviewPayload();
    previewErrors = preview.errors;
    if (preview.errors.length === 0) {
      payload = preview.payload;
    }
  } else if (formFields.length > 0) {
    const fallback = buildNormalizedValuesJson(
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
        input: fieldInputs[field.fieldId] ?? createDefaultFieldInput(field),
        required: field.required,
      })),
    );
    payload = Object.fromEntries(
      Object.entries(fallback.valuesJson).filter(([, value]) => value != null && value !== ""),
    );
    if (!payload[PLANT_CREATED_NAME_FIELD_ID] && name) {
      payload.name = name;
    }
  }

  return { payload, previewErrors };
}

export function mapPreviewErrorsToRegistryErrors(
  errors: PlantCreatedPayloadResult["previewErrors"],
): RegistryValuesBuildError[] {
  return errors.flatMap(error =>
    error.fieldId
      ? [
          {
            fieldId: error.fieldId,
            code: error.code as RegistryValuesBuildError["code"],
            message: error.message,
          },
        ]
      : [],
  );
}

type CreatePlantWithCreatedEventParams = {
  name: string;
  diaryId?: string;
  groupId?: string;
  sessionScope?: string;
};

export type CreatePlantWithCreatedEventResult = {
  plantId?: string;
  eventRecorded: boolean;
  previewErrors: PlantCreatedPayloadResult["previewErrors"];
  previewWarning?: string;
};

export async function createPlantWithCreatedEvent(
  store: TRootMstStore,
  params: CreatePlantWithCreatedEventParams,
): Promise<CreatePlantWithCreatedEventResult> {
  const name = params.name.trim();
  const sessionKey = registryProfileFormSessionKey(
    "Plant",
    PLANT_CREATED_PROFILE_KEY,
    params.sessionScope,
  );
  const view = store.registryProfileFormView(sessionKey);

  const { payload, previewErrors } = await buildPlantCreatedEventPayload({
    plantName: name,
    isProfileReady: view.isReady,
    formFields: view.formFields as UxRegistryProfileFieldRow[],
    fieldInputs: view.fieldInputs,
    buildPreviewPayload: async () => {
      const preview = await store.buildRegistryProfileFormPreview(sessionKey);
      return {
        payload: preview.payload ?? {},
        errors: preview.errors ?? [],
      };
    },
  });

  if (previewErrors.length > 0) {
    return {
      eventRecorded: false,
      previewErrors,
      previewWarning: previewErrors[0]?.message,
    };
  }

  const created = await store.createPlant({
    name,
    diaryId: params.diaryId?.trim() || undefined,
    groupId: params.groupId?.trim() || undefined,
  });

  try {
    await store.createNestPlantEvent({
      plantId: created.id,
      actionPath: PLANT_CREATED_ACTION_PATH,
      payloadJson: JSON.stringify(payload),
    });
    return { plantId: created.id, eventRecorded: true, previewErrors: [] };
  } catch {
    return {
      plantId: created.id,
      eventRecorded: false,
      previewErrors: [],
    };
  }
}
