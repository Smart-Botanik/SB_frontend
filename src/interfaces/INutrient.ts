import type { ENutrientUnit, EVolumeUnit } from "@/core/enums";
import type { IProduct, IProductDto } from "./IProduct";
import type { IRecord } from "./Records";

export interface INutrientItem {
  id?: string;
  amount?: IRecord<ENutrientUnit>;
  product: IProduct | null;
}

export interface INutrientItemRequestDto {
  id: string;
  nutrient_amount: IRecord<ENutrientUnit>;
  watering_amount: IRecord<EVolumeUnit>;
  // represent ID
  product: string;
}

export interface INutrientItemDto {
  id: string;
  nutrient_amount: IRecord<ENutrientUnit>;
  watering_amount: IRecord<EVolumeUnit>;
  product: IProductDto;
}
