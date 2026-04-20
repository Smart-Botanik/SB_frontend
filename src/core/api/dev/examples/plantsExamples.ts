import { generateProduct } from "./productsExample";

import type { IPlant } from "@/interfaces";

import { EPeriod, EPotType } from "@/core/enums";


export const generatePlantPreview = (plant: Partial<IPlant> = {}): IPlant => ({
  id: "plant-id-1",
  title: "Помидоры",
  description: "Описание растения.",
  startedAt: "2026-01-01",
  potType: EPotType.STANDART,
  potSize: 10,
  period: EPeriod.VEGA,
  periodDays: 14,
  product: generateProduct(),
  ...plant,
});
