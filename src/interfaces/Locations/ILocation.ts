import type { TDynamicZone } from "../DynamicZone";
import type { IEquipmentLamp } from "../Equipment";
import type { ELocationStatus, ELocationSubType, ELocationType } from "./LocationEnums";

export interface ILocationSpecsLighting {
  __typename?: "ComponentLocationSpecsLighting";
  vegetation_lamps?: IEquipmentLamp[];
  bloom_lamps?: IEquipmentLamp[];
}

export interface ILocationSpecsEnclosure {
  __typename?: "ComponentLocationSpecsEnclosure";
  product?: string;
  width?: number;
  height?: number;
  depth?: number;
}

export interface ILocationSpecsSpace {
  __typename?: "ComponentLocationSpecsSpace";
  width?: number;
  height?: number;
  depth?: number;
}

export interface ILocationSpecsArea {
  __typename?: "ComponentLocationSpecsArea";
  width?: number;
  depth?: number;
}

export type TLocationSpecsBlock =
  | ILocationSpecsLighting
  | ILocationSpecsEnclosure
  | ILocationSpecsSpace
  | ILocationSpecsArea;

export interface ILocation {
  id: string;
  name: string;
  status: ELocationStatus;
  type?: ELocationType;
  sub_type?: ELocationSubType;
  capacity?: number;
  specs?: TDynamicZone<TLocationSpecsBlock>;
  description?: string;
}

export interface ILocationDto extends Omit<ILocation, "id"> {
  documentId: string;
}
