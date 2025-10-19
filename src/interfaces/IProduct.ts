import type { IPaginationMeta } from "./IApi";
import type { IBrand, IBrandDto } from "./IBrand";
import type { IMediaSrc } from "./IStrapiApi";
import type { ELampType, EProductCategory, ESoilType } from "@/enums";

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
  avatar: IMediaSrc;
  category: EProductCategory;
  brand?: IBrand;
}
export interface IProductDto extends Omit<IProduct, "id" | "brand"> {
  documentId: string;
  brand: IBrandDto;
}
export interface IProductPreviewDto extends IProductDto {
  previewType?: string;
}
export interface IProductPreview extends IProduct {
  previewType?: string;
}

// export interface ILampPreview extends IProductPreview<ILampProperties> {}
export interface ISubstratePreview extends IProductPreview {
  substrateType?: string;
}

export interface IReadProductsDto {
  brandId: string;
  query: string;
  category: EProductCategory;
}

export interface IGetProductPreviewDtoResponse {
  product: IProductPreview;
}

export interface IGetProductsDtoResponse {
  data: {
    products: {
      data: IProductDto[];
      meta: {
        pagination: IPaginationMeta;
      };
    };
  };
}
