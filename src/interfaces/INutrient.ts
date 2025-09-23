// import type { ENutrientUnit, EVolumeUnit } from "@/enums";

import type { IProduct } from "./IProduct";

export interface INutrientItem extends IProduct {
  value?: number;
  // nutrientUnit: ENutrientUnit;
  // volumeUnit: EVolumeUnit;
}
