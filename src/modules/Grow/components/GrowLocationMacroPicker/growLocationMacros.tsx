import type { ReactNode } from "react";

import {
  BedIcon,
  GrowboxIcon,
  RoomIcon,
} from "@/core/components/atoms/EnvironmentTypeIcons";

import type { ELocationSubType, ELocationType } from "@/interfaces";

export type GrowLocationMacro = {
  value: ELocationSubType;
  label: string;
  icon: ReactNode;
  locationType: ELocationType;
};

/** Популярные макросы создания локации в grow-модалках. */
export const GROW_LOCATION_MACROS: GrowLocationMacro[] = [
  {
    value: "outdoor_bed",
    label: "Грядка",
    icon: <BedIcon />,
    locationType: "outdoor",
  },
  {
    value: "indoor_growbox",
    label: "Гроубокс",
    icon: <GrowboxIcon />,
    locationType: "indoor",
  },
  {
    value: "indoor_room",
    label: "Комната",
    icon: <RoomIcon />,
    locationType: "indoor",
  },
];

export function getGrowLocationMacro(
  environment?: ELocationSubType,
): GrowLocationMacro | undefined {
  if (!environment) return undefined;
  return GROW_LOCATION_MACROS.find(macro => macro.value === environment);
}
