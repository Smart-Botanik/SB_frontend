import type { IPlant } from "@/interfaces";

import { EPeriod, EPotType } from "@/core/enums";

import { generateProduct } from "./productsExample";

export const generatePlantPreview = (plant: Partial<IPlant> = {}): IPlant => ({
  id: "plant-id-1",
  title: "AK Auto",
  description: "Описание сорта и условия выращивания.",
  startedAt: "2026-01-01",
  potType: EPotType.STANDART,
  potSize: 10,
  period: EPeriod.VEGA,
  periodDays: 14,
  product: generateProduct(),
  ...plant,
});
