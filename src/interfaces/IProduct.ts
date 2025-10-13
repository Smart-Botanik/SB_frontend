import type {
  EBrandCategory,
  ELampType,
  EProductCategory,
  ESoilType,
} from "@/enums";

import type { IAvatar, StrapiGraphQLResponse } from "./IStrapiApi";
import type { IBrand, IBrandDto } from "./IBrand";

export interface ILampProperties {
  power: number;
  type: ELampType;
}

export interface ISubstrateProperties {
  type: ESoilType;
}

export interface IProduct {
  id: string;
  name: string;
  avatar: IAvatar;
  category: EProductCategory;
  brand?: IBrand;
}
export interface IProductDto extends Omit<IProduct, "id" | "brand"> {
  documentId: string;
  brand: IBrandDto;
}
export interface IProductPreviewDto extends IProductDto {}
export interface IProductPreview extends IProduct {}

// export interface ILampPreview extends IProductPreview<ILampProperties> {}
export interface ISubstratePreview
  extends IProductPreview<ISubstrateProperties> {}

export interface IReadProductsDto {
  brandId: string;
  query: string;
  category: EProductCategory;
}

export interface IGetProductPreviewDtoResponse
  extends StrapiGraphQLResponse<IProductPreview, "product"> {}

export interface IGetProductsDtoResponse
  extends StrapiGraphQLResponse<IProductDto[], "products"> {}
