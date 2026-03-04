export type ELocationStatus = "active" | "archived";
export type ELocationType = "indoor" | "outdoor" | "greenhouse";

export type ELocationSubType =
  | "indoor_growbox"
  | "indoor_cabinet"
  | "indoor_pc_case"
  | "indoor_shelf"
  | "indoor_room"
  | "outdoor_bed"
  | "outdoor_soil"
  | "outdoor_pot"
  | "greenhouse_classic"
  | "greenhouse_tunnel";

export interface IEquipmentLamp {
  product_name?: string;
  product?: {
    documentId?: string;
    name?: string;
  };
  wattage?: number;
  dimensions?: string;
  count?: number;
}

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
  specs?: TLocationSpecsBlock[];
  description?: string;
}

export interface ILocationDto extends Omit<ILocation, "id"> {
  documentId: string;
}
