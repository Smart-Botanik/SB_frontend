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

