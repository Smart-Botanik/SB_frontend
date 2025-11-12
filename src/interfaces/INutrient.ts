import type { ENutrientUnit, EVolumeUnit } from "../enums";
import type { IProduct, IProductDto } from "./IProduct";
import type { IRecord } from "./Records";

export interface INutrientItem {
  id: string;
  nutrientAmout: IRecord<ENutrientUnit>;
  wateringAmount: IRecord<EVolumeUnit>;
  product: IProduct;
}

export interface INutrientItemDto {
  id: string;
  nutrient_amount: IRecord<ENutrientUnit>;
  watering_amount: IRecord<EVolumeUnit>;
  product: IProductDto;
}
