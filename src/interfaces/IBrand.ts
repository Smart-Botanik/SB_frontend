import type { IPagination, TGraphQLCollectionResponse } from "./IApi";
import type { IMediaSrc } from "./IStrapiApi";
import type { EBrandCategory } from "@/core/enums";

export interface IBrand {
  id: string;
  avatar: IMediaSrc;
  name: string;
  category: EBrandCategory;
}

export interface IBrandDto extends Omit<IBrand, "id"> {
  documentId: string;
}

export interface IReadBrandsDto {
  query: string;
  category?: EBrandCategory;
}

export interface IBrands {
  brands: IBrand[];
}

export type TReadBrandsResponseDto = TGraphQLCollectionResponse<IBrandDto, "brands">;

export interface TReadBrandsResponse {
  brands: IBrand[];
  pagination: IPagination;
}
