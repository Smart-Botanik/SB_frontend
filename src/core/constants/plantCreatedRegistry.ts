import type { UxRegistryProfileFieldRow } from "@growing/ui";

/** Registry profile for starter plant event payload assembly. */
export const PLANT_CREATED_PROFILE_KEY = "plant.created.v1";

/** Runtime action path written after `createPlant`. */
export const PLANT_CREATED_ACTION_PATH = "common.plant.created";

export const PLANT_CREATED_NAME_FIELD_ID = "plant.created.name";
export const PLANT_CREATED_PRODUCT_FIELD_ID = "plant.created.product_id";

/** Shown after «Добавить дату и период». */
export const PLANT_CREATED_DATE_PERIOD_FIELD_IDS = [
  "plant.created.planting.date",
  "plant.created.period",
] as const;

/** Shown after «Добавить горшок». */
export const PLANT_CREATED_POT_FIELD_IDS = [
  "plant.created.pot_type",
  "plant.created.pot_size",
  "plant.created.pot.width",
  "plant.created.pot.height",
] as const;

/** Shown after «Добавить грядку». */
export const PLANT_CREATED_BED_FIELD_IDS = [
  "plant.created.bed.width",
  "plant.created.bed.height",
] as const;

/** All optional registry fields in the create-plant modal. */
export const PLANT_CREATED_MODAL_REGISTRY_FIELD_IDS = [
  ...PLANT_CREATED_DATE_PERIOD_FIELD_IDS,
  ...PLANT_CREATED_POT_FIELD_IDS,
  ...PLANT_CREATED_BED_FIELD_IDS,
] as const;

export type PlantCreatedModalRegistryFieldId =
  (typeof PLANT_CREATED_MODAL_REGISTRY_FIELD_IDS)[number];

/** Hidden in modal — captured elsewhere or deferred. */
export const PLANT_CREATED_MODAL_EXCLUDED_FIELD_IDS = new Set<string>([
  PLANT_CREATED_NAME_FIELD_ID,
  PLANT_CREATED_PRODUCT_FIELD_ID,
  "plant.created.item_label",
  "plant.created.notes",
]);

export const PLANT_CURRENT_FIELD_LABELS: Record<string, string> = {
  name: "Название",
  itemLabel: "Метка",
  productId: "Продукт (ID)",
  "pot.type": "Тип горшка",
  "pot.size": "Объём горшка",
  "pot.width": "Ширина горшка",
  "pot.height": "Длина горшка",
  potType: "Тип горшка",
  potSize: "Объём горшка",
  "bed.width": "Ширина места",
  "bed.height": "Длина места",
  "sizes.width": "Ширина места",
  "sizes.height": "Длина места",
  "planting.date": "Дата посадки",
  period: "Период",
  notes: "Заметка",
  description: "Описание",
  last_ph: "Последний pH",
  last_ppm: "Последний PPM",
  last_watered_at: "Последний полив",
};

export const PLANT_POT_TYPE_LABELS: Record<string, string> = {
  growBag: "Гроу-мешок",
  airPot: "Air Pot",
  standart: "Стандарт",
  plastic: "Пластик",
};

export const PLANT_PERIOD_LABELS: Record<string, string> = {
  germination: "Герминация",
  vegetation: "Вегетация",
  bloom: "Цветение",
  preharvest: "Подготовка к урожаю",
  flowering: "Цветение",
  harvest: "Харвест",
  flushing: "Промывка",
  drying: "Сушка",
  dormancy: "Покой",
};

const lengthPattern = {
  key: "length.cm.decimal.v1",
  canonicalUnit: "cm",
  allowedUnits: ["cm"],
  defaultInputUnit: "cm",
};

const volumePattern = {
  key: "volume.l_g.decimal.v1",
  canonicalUnit: "L",
  allowedUnits: ["L", "G"],
  defaultInputUnit: "L",
};

/** Fallback rows when registry catalog is still loading or profile is not seeded yet. */
export const PLANT_CREATED_FALLBACK_FIELD_ROWS: Record<
  PlantCreatedModalRegistryFieldId,
  UxRegistryProfileFieldRow
> = {
  "plant.created.planting.date": {
    fieldId: "plant.created.planting.date",
    label: "Дата посадки",
    valueType: "date",
    semanticKind: "generic",
    required: false,
    pattern: null,
  },
  "plant.created.period": {
    fieldId: "plant.created.period",
    label: "Период",
    valueType: "string",
    semanticKind: "generic",
    required: false,
    pattern: null,
    formatJson: {
      mode: "select",
      options: ["germination", "vegetation", "bloom", "preharvest", "harvest"],
    },
  },
  "plant.created.pot_type": {
    fieldId: "plant.created.pot_type",
    label: "Тип горшка",
    valueType: "string",
    semanticKind: "generic",
    required: false,
    pattern: null,
    formatJson: {
      mode: "select",
      options: ["growBag", "airPot", "standart", "plastic"],
    },
  },
  "plant.created.pot_size": {
    fieldId: "plant.created.pot_size",
    label: "Объём горшка",
    valueType: "number",
    semanticKind: "generic",
    fieldPatternKey: volumePattern.key,
    unit: "L",
    required: false,
    pattern: volumePattern,
  },
  "plant.created.pot.width": {
    fieldId: "plant.created.pot.width",
    label: "Ширина горшка",
    valueType: "number",
    semanticKind: "length",
    fieldPatternKey: lengthPattern.key,
    unit: "cm",
    required: false,
    pattern: lengthPattern,
  },
  "plant.created.pot.height": {
    fieldId: "plant.created.pot.height",
    label: "Длина горшка",
    valueType: "number",
    semanticKind: "length",
    fieldPatternKey: lengthPattern.key,
    unit: "cm",
    required: false,
    pattern: lengthPattern,
  },
  "plant.created.bed.width": {
    fieldId: "plant.created.bed.width",
    label: "Ширина места",
    valueType: "number",
    semanticKind: "length",
    fieldPatternKey: lengthPattern.key,
    unit: "cm",
    required: false,
    pattern: lengthPattern,
  },
  "plant.created.bed.height": {
    fieldId: "plant.created.bed.height",
    label: "Длина места",
    valueType: "number",
    semanticKind: "length",
    fieldPatternKey: lengthPattern.key,
    unit: "cm",
    required: false,
    pattern: lengthPattern,
  },
};

