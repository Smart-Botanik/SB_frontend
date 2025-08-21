import { EProductCategory } from "@/enums";

export interface IBrand {
  id: string;
  avatar: string;
  name: string;
  category: EProductCategory;
}

export interface IReadBrandsDto {
  query: string;
  category?: EProductType;
}
