import type { IPagination, IGraphQLResponse } from "./IApi";
import type { IMediaSrc } from "./IApi";
import type { IBrand, IBrandDto } from "./IBrand";
import type { ITaxonomyTag } from "./ITaxonomyTag";
import type { EProductCategory } from "@/core/enums";

export interface IProduct {
  id: string;
  name: string;
  avatar: IMediaSrc;
  category: EProductCategory;
  brand: IBrand;
  taxonomyTags?: ITaxonomyTag[];
}

export interface IProductDto extends Omit<IProduct, "id" | "brand"> {
  documentId: string;
  brand: IBrandDto;
}

export type TReadProductPreviewResponseDto = IGraphQLResponse<IProduct, "product">;
export type TReadProductPreviewResponse = IGraphQLResponse<IProduct, "product">;

export interface IReadProductsRequestDto {
  brandId: string;
  query: string;
  category: EProductCategory;
}

export type TReadProductsResponseDto = {
  data: {
    products: {
      items: IProduct[];
      total: number;
    };
  };
};

export interface IReadProductsResponse {
  products: IProduct[];
  pagination: IPagination;
}
