import type { EBrandCategory } from "@/enums";

export interface IProduct {
  id: string;
  avatar: string;
  name: string;
  brand_id: string;
  brand_name: string;
}

export interface IReadProductsDto {
  query: string;
  category: EBrandCategory;
  brand_id: string;
}
