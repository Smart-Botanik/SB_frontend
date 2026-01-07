import type { IPagination, IGraphQLResponse, TGraphQLCollectionResponse } from "./IApi";
import type { IBrand, IBrandDto } from "./IBrand";
import type { IMediaSrc } from "./IStrapiApi";
import type { ELampType, EProductCategory, ESoilType } from "@/core/enums";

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
  brand: IBrand;
}
export interface IProductDto extends Omit<IProduct, "id" | "brand"> {
  documentId: string;
  brand: IBrandDto;
}

export type TReadProductPreviewResponseDto = IGraphQLResponse<IProductDto, "product">;
export type TReadProductPreviewResponse = IGraphQLResponse<IProduct, "product">;

export interface IReadProductsRequestDto {
  brandId: string;
  query: string;
  category: EProductCategory;
}

export type TReadProductsResponseDto = TGraphQLCollectionResponse<IProductDto, "products">;

export interface IReadProductsResponse {
  products: IProduct[];
  pagination: IPagination;
}
