import type { ReactNode } from "react";

import {
  IndoorLocationIcon,
  OutdoorLocationIcon,
} from "@/core/components/atoms/EnvironmentTypeIcons";
import GreenHouseIcon from "@/assets/greenhouse.svg?react";
import { LOCATION_TYPE_LABELS } from "@/core/constants/locationDisplayLabels";

import type { ELocationType } from "@/interfaces";

export type GrowLocationTypeOption = {
  value: ELocationType;
  label: string;
  icon: ReactNode;
};

/** Базовый выбор indoor/outdoor для grow-модалок. */
export const GROW_LOCATION_TYPE_OPTIONS: GrowLocationTypeOption[] = [
  { value: "indoor", label: LOCATION_TYPE_LABELS.indoor, icon: <IndoorLocationIcon /> },
  { value: "outdoor", label: LOCATION_TYPE_LABELS.outdoor, icon: <OutdoorLocationIcon /> },
];

/** Полный выбор типа среды для расширенной формы локации. */
export const GROW_EXTENDED_LOCATION_TYPE_OPTIONS: GrowLocationTypeOption[] = [
  ...GROW_LOCATION_TYPE_OPTIONS,
  { value: "greenhouse", label: LOCATION_TYPE_LABELS.greenhouse, icon: <GreenHouseIcon /> },
];
