import type { ReactNode } from "react";

import WateringAeroIcon from "@/assets/watering_types/watering_aeroponics.svg?react";
import WateringDripIcon from "@/assets/watering_types/watering_drip.svg?react";
import WateringHydroIcon from "@/assets/watering_types/watering_hydroponics.svg?react";
import WateringManualIcon from "@/assets/watering_types/watering_manual.svg?react";
import { EWateringType } from "@/core/enums";

export type GrowWateringTypeOption = {
  value: EWateringType;
  label: string;
  icon: ReactNode;
};

export const GROW_WATERING_TYPE_OPTIONS: GrowWateringTypeOption[] = [
  { value: EWateringType.MANUAL, label: "Ручной", icon: <WateringManualIcon /> },
  { value: EWateringType.DRIP, label: "Капельный", icon: <WateringDripIcon /> },
  { value: EWateringType.HYDROPONICS, label: "Гидропоника", icon: <WateringHydroIcon /> },
  { value: EWateringType.AEROPONICS, label: "Аэропоника", icon: <WateringAeroIcon /> },
];
