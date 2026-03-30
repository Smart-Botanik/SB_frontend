import type { IProduct, IProductDto } from "./IProduct";
import type { IRecord } from "./Records";
import type { ENutrientUnit, EVolumeUnit } from "@/core/enums";

export interface INutrientItem {
  id?: string;
  amount?: IRecord<ENutrientUnit>;
  product: IProduct | null;
}

export interface INutrientItemDto {
  id: string;
  nutrient_amount: IRecord<ENutrientUnit>;
  watering_amount: IRecord<EVolumeUnit>;
  product: IProductDto;
}
