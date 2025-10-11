import type { EBrandCategory } from "../enums/EBrandCategory";

export interface IBrand {
  id: string;
  avatar: {
    url: string;
  };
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

export interface IReadBrandsResponseDto {
  brands: IBrandDto[];
}

export interface IBrands {
  brands: IBrand[];
}
