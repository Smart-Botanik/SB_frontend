/** Re-export canonical keys from contracts; labels stay local for UI. */
export {
  DIARY_SETUP_CONFIG_ACTION_PATH,
  DIARY_SETUP_CONFIG_PROFILE_KEY,
} from "@growing/contracts";

export const DIARY_CURRENT_FIELD_LABELS: Record<string, string> = {
  watering_type: "Тип полива",
  room_type: "Тип помещения",
};
