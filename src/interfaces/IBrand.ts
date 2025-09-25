import type { EBrandCategory } from "../enums/EBrandCategory";

export interface IBrand {
  id: string;
  avatar: {
    url: string;
  };
  name: string;
  category: EBrandCategory;
}

export interface IReadBrandsDto {
  query: string;
  category?: EBrandCategory;
}

export interface IReadBrandsResponseDto {
  brands: IBrand[];
}
