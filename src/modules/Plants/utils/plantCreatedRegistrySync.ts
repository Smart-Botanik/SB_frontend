import {
  createDefaultFieldInput,
  type PlantPeriodPhase,
  type PlantPotType,
  type RegistryFieldInputValue,
} from "@growing/contracts";
import type { UxCreateBatchItem } from "@growing/ui";

import {
  PLANT_CREATED_BED_FIELD_IDS,
  PLANT_CREATED_DATE_PERIOD_FIELD_IDS,
  PLANT_CREATED_NAME_FIELD_ID,
  PLANT_CREATED_POT_FIELD_IDS,
  PLANT_CREATED_PRODUCT_FIELD_ID,
} from "@/core/constants/plantCreatedRegistry";

function normalizePotType(raw: string | undefined): PlantPotType | "" {
  const v = (raw ?? "").trim();
  if (v === "growBag" || v === "airPot" || v === "standart" || v === "plastic") {
    return v;
  }
  return "";
}

function normalizePeriod(raw: string | undefined): PlantPeriodPhase | "" {
  const v = (raw ?? "").trim();
  if (v === "germination" || v === "vegetation" || v === "bloom" || v === "harvest") {
    return v;
  }
  return "";
}

/** Maps batch table row fields into registry session inputs when opening the group editor. */
export function hydratePlantCreatedRegistryFromBatchItem(
  item: Pick<
    UxCreateBatchItem,
    "name" | "productId" | "potType" | "potSize" | "period" | "itemLabel"
  >,
): Record<string, RegistryFieldInputValue> {
  const inputs: Record<string, RegistryFieldInputValue> = {};

  const name = item.name.trim();
  if (name) {
    inputs[PLANT_CREATED_NAME_FIELD_ID] = { value: name };
  }

  const productId = item.productId.trim();
  if (productId) {
    inputs[PLANT_CREATED_PRODUCT_FIELD_ID] = { value: productId };
  }

  const period = normalizePeriod(item.period);
  if (period) {
    inputs["plant.created.period"] = { value: period };
  }

  const potType = normalizePotType(item.potType);
  if (potType) {
    inputs["plant.created.pot_type"] = { value: potType };
  }

  const potSize = item.potSize.trim();
  if (potSize) {
    const parsed = Number(potSize);
    inputs["plant.created.pot_size"] = {
      value: Number.isFinite(parsed) ? parsed : potSize,
    };
  }

  const itemLabel = item.itemLabel.trim();
  if (itemLabel) {
    inputs["plant.created.item_label"] = { value: itemLabel };
  }

  return inputs;
}

/** Keeps batch table columns in sync with registry editor values. */
export function syncBatchItemFromRegistryInputs(
  fieldInputs: Record<string, RegistryFieldInputValue>,
): Partial<UxCreateBatchItem> {
  const readString = (fieldId: string): string => {
    const value = fieldInputs[fieldId]?.value;
    return typeof value === "string" ? value.trim() : "";
  };

  const potSizeValue = fieldInputs["plant.created.pot_size"]?.value;
  const potSize =
    typeof potSizeValue === "number"
      ? String(potSizeValue)
      : typeof potSizeValue === "string"
        ? potSizeValue.trim()
        : "";

  return {
    itemLabel: readString("plant.created.item_label"),
    potType: normalizePotType(readString("plant.created.pot_type")),
    potSize,
    period: normalizePeriod(readString("plant.created.period")),
  };
}

export function applyRegistryFieldInputs(
  setFieldValue: (fieldId: string, next: RegistryFieldInputValue) => void,
  fieldIds: readonly string[],
  inputs: Record<string, RegistryFieldInputValue>,
  formFields: Array<{ fieldId: string; valueType: string }>,
) {
  const fieldsById = new Map(formFields.map(field => [field.fieldId, field]));

  for (const fieldId of fieldIds) {
    const field = fieldsById.get(fieldId);
    if (!field) {
      continue;
    }
    const next = inputs[fieldId] ?? createDefaultFieldInput(field);
    setFieldValue(fieldId, next);
  }
}

export const PLANT_CREATED_BATCH_REGISTRY_FIELD_IDS = [
  PLANT_CREATED_NAME_FIELD_ID,
  PLANT_CREATED_PRODUCT_FIELD_ID,
  "plant.created.item_label",
  ...PLANT_CREATED_DATE_PERIOD_FIELD_IDS,
  ...PLANT_CREATED_POT_FIELD_IDS,
  ...PLANT_CREATED_BED_FIELD_IDS,
] as const;
