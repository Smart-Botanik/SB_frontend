/** Registry profile for starter plant event payload assembly. */
export const PLANT_CREATED_PROFILE_KEY = "plant.created.v1";

/** Runtime action path written after `createPlant`. */
export const PLANT_CREATED_ACTION_PATH = "common.plant.created";

export const PLANT_CURRENT_FIELD_LABELS: Record<string, string> = {
  name: "Название",
  itemLabel: "Метка",
  productId: "Продукт (ID)",
  potType: "Тип горшка",
  potSize: "Объём горшка",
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
  germination: "Проращивание",
  vegetation: "Вегетация",
  bloom: "Цветение",
  flowering: "Цветение",
  harvest: "Сбор",
  flushing: "Промывка",
  drying: "Сушка",
  dormancy: "Покой",
};
