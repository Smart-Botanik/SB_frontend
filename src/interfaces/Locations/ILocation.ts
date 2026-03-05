import type { TDynamicZone } from "../DynamicZone";
import type { IEquipmentLamp } from "../Equipment";
import type { ELocationStatus, ELocationSubType, ELocationType } from "./LocationEnums";

export interface ILocationSpecsLighting {
  __typename?: "ComponentLocationSpecsLighting";
  vegetation_lamps?: IEquipmentLamp[];
  bloom_lamps?: IEquipmentLamp[];
}

export type TLocationSpecsBlock = ILocationSpecsLighting;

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
