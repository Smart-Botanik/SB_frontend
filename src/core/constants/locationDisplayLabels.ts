import type { ELocationStatus, ELocationSubType, ELocationType } from "@/interfaces";

export const LOCATION_TYPE_LABELS: Record<ELocationType, string> = {
  indoor: "В помещении",
  outdoor: "На улице",
  greenhouse: "Теплица",
};

export const LOCATION_STATUS_LABELS: Record<ELocationStatus, string> = {
  active: "Активна",
  archived: "В архиве",
};

const ENVIRONMENT_LABELS: Record<ELocationSubType, string> = {
  indoor_growbox: "Гроубокс",
  indoor_cabinet: "Шкаф",
  indoor_pc_case: "Корпус ПК",
  indoor_shelf: "Полка",
  indoor_table: "Стол",
  indoor_room: "Комната",
  outdoor_bed: "Грядка",
  outdoor_soil: "Грунт",
  outdoor_pot: "Горшок",
  greenhouse_classic: "Теплица (классическая)",
  greenhouse_tunnel: "Теплица (туннель)",
};

export function getEnvironmentLabel(environment?: ELocationSubType): string | undefined {
  if (!environment) return undefined;
  return ENVIRONMENT_LABELS[environment] ?? environment;
}
