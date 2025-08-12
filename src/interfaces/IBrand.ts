import { EBrandCategory } from "@/enums";

export interface IBrand {
  id: string;
  avatar: string;
  name: string;
  category: EBrandCategory;
}

export interface IReadBrandsDto {
  query: string;
  category?: EBrandCategory;
}
