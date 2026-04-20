import type { TDynamicZone } from "../DynamicZone";
import type { IEquipmentLamp } from "../Equipment";
import type { ELocationStatus, ELocationSubType, ELocationType } from "./LocationEnums";
import type { EWateringType } from "@/core/enums";

export interface ILocationSpecsLighting {
  __typename?: "ComponentLocationSpecsLighting";
  vegetation_lamps?: IEquipmentLamp[];
  bloom_lamps?: IEquipmentLamp[];
}

export interface ILocationSpecsEnclosure {
  __typename?: "ComponentLocationSpecsEnclosure";
  product?:
    | string
    | {
        documentId: string;
        name?: string;
      };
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

export type TAirFilterType = "Carbon" | "HEPA" | "Pre-filter";

export interface ILocationSpecsAirFilter {
  __typename?: "ComponentLocationSpecsAirFilter";
  product?:
    | string
    | {
        documentId: string;
        name?: string;
      };
  airflowCapacity?: number;
  filterType?: TAirFilterType;
}

export type TLocationSpecsBlock =
  | ILocationSpecsLighting
  | ILocationSpecsEnclosure
  | ILocationSpecsSpace
  | ILocationSpecsArea
  | ILocationSpecsAirFilter;

export interface ILocation {
  id: string;
  name: string;
  status: ELocationStatus;
  type?: ELocationType;
  environment?: ELocationSubType;
  specs?: TDynamicZone<TLocationSpecsBlock>;
  wateringType?: EWateringType;
  description?: string;
  capacity?: number;
  occupied_slots?: number;
}

/** Карточка локации с Nest (связи подгружаются отдельным запросом `readLocation`). */
export interface ILocationDetail extends ILocation {
  plantsInLocation?: { id: string; name: string }[];
  diariesInLocation?: { id: string; title?: string | null }[];
}

export interface ILocationDto extends Omit<ILocation, "id"> {
  documentId: string;
}
