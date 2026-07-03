import type { ReactNode } from "react";

import {
  BedIcon,
  CabinetIcon,
  GrowboxIcon,
  RoomIcon,
  ShelfIcon,
  TableIcon,
} from "@/core/components/atoms/EnvironmentTypeIcons";
import GreenHouseIcon from "@/assets/greenhouse.svg?react";
import { getEnvironmentLabel } from "@/core/constants/locationDisplayLabels";

import type { ELocationSubType, ELocationType } from "@/interfaces";

export type GrowEnvironmentOption = {
  value: ELocationSubType;
  label: string;
  icon: ReactNode;
};

/** Основные indoor-типы для быстрого выбора в grow-модалках. */
export const GROW_INDOOR_ENVIRONMENT_OPTIONS: GrowEnvironmentOption[] = [
  { value: "indoor_growbox", label: "Гроубокс", icon: <GrowboxIcon /> },
  { value: "indoor_cabinet", label: "Шкаф", icon: <CabinetIcon /> },
  { value: "indoor_table", label: "Стол", icon: <TableIcon /> },
  { value: "indoor_shelf", label: "Полка", icon: <ShelfIcon /> },
  { value: "indoor_room", label: "Комната", icon: <RoomIcon /> },
];

/** Indoor-типы для расширенной формы (включая корпус ПК). */
export const GROW_EXTENDED_INDOOR_ENVIRONMENT_OPTIONS: GrowEnvironmentOption[] = [
  ...GROW_INDOOR_ENVIRONMENT_OPTIONS,
  { value: "indoor_pc_case", label: "Корпус ПК", icon: <CabinetIcon /> },
];

/** Основные outdoor-типы для быстрого выбора в grow-модалках. */
export const GROW_OUTDOOR_ENVIRONMENT_OPTIONS: GrowEnvironmentOption[] = [
  { value: "outdoor_bed", label: "Грядка", icon: <BedIcon /> },
  { value: "outdoor_soil", label: "Грунт", icon: <BedIcon /> },
  { value: "outdoor_pot", label: "Горшок", icon: <BedIcon /> },
];

/** Типы теплиц для расширенной формы. */
export const GROW_GREENHOUSE_ENVIRONMENT_OPTIONS: GrowEnvironmentOption[] = [
  {
    value: "greenhouse_classic",
    label: getEnvironmentLabel("greenhouse_classic") ?? "Теплица (классическая)",
    icon: <GreenHouseIcon />,
  },
  {
    value: "greenhouse_tunnel",
    label: getEnvironmentLabel("greenhouse_tunnel") ?? "Теплица (туннель)",
    icon: <GreenHouseIcon />,
  },
];

export function getGrowEnvironmentOptions(
  locationType: ELocationType,
  variant: "compact" | "extended" = "compact",
  options?: { includePcCase?: boolean; currentSubType?: ELocationSubType },
): GrowEnvironmentOption[] {
  if (locationType === "greenhouse") {
    return GROW_GREENHOUSE_ENVIRONMENT_OPTIONS;
  }

  if (locationType === "outdoor") {
    return GROW_OUTDOOR_ENVIRONMENT_OPTIONS;
  }

  if (variant === "extended") {
    const includePcCase =
      options?.includePcCase || options?.currentSubType === "indoor_pc_case";
    return includePcCase
      ? GROW_EXTENDED_INDOOR_ENVIRONMENT_OPTIONS
      : GROW_INDOOR_ENVIRONMENT_OPTIONS;
  }

  return GROW_INDOOR_ENVIRONMENT_OPTIONS;
}
