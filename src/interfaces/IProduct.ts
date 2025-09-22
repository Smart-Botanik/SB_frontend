import type { ELampType, EProductCategory, ESoilType } from "@/enums";

export interface ILampProperties {
  power: number;
  type: ELampType;
}

export interface ISubstrateProperties {
  type: ESoilType;
}

export interface IProduct<P = unknown> {
  id: string;
  name: string;
  brand_id: string;
  brand_name: string;
  category: EProductCategory;
  props?: P;
}

export interface IProductPreview<P = unknown>
  extends Pick<IProduct<P>, "id" | "name" | "props"> {
  brand?: {
    title: string;
    avatar: string;
  };
}

export interface ILampPreview extends IProductPreview<ILampProperties> {}
export interface ISubstratePreview
  extends IProductPreview<ISubstrateProperties> {}

export interface IReadProductsDto {
  query: string;
  brand_id: string;
}
