/** Re-export canonical keys from contracts; labels stay local for UI. */
export {
  DIARY_SETUP_CONFIG_ACTION_PATH,
  DIARY_SETUP_CONFIG_PROFILE_KEY,
} from "@growing/contracts";

/** Метод полива — только у Location; поле скрыто в UI настройки дневника. */
export const DIARY_SETUP_WATERING_FIELD_ID = "diary.setup.watering_type";

export const DIARY_CURRENT_FIELD_LABELS: Record<string, string> = {
  room_type: "Тип помещения",
};
