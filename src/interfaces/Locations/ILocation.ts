import type { TDynamicZone } from "../DynamicZone";
import type { IEquipmentAirFilter, IEquipmentLamp, IEquipmentVentilationFan } from "../Equipment";
import type {
  ELocationStatus,
  ELocationSubType,
  ELocationType,
  ESeatLayoutMode,
} from "./LocationEnums";
import type { ISeat, ISeatPosition } from "./ISeat";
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
  filters?: IEquipmentAirFilter[];
}

export interface ILocationSpecsVentilation {
  __typename?: "ComponentLocationSpecsVentilation";
  fans?: IEquipmentVentilationFan[];
}

export type TLocationSpecsBlock =
  | ILocationSpecsLighting
  | ILocationSpecsEnclosure
  | ILocationSpecsSpace
  | ILocationSpecsArea
  | ILocationSpecsAirFilter
  | ILocationSpecsVentilation;

export interface ILocationDimensions {
  width?: number;
  depth?: number;
  height?: number;
  unit?: string;
}

export interface ILocationLayoutMeta {
  gridCols?: number;
  gridRows?: number;
  cellWidthCm?: number;
  cellDepthCm?: number;
}

export interface ILocation {
  id: string;
  name: string;
  status: ELocationStatus;
  /** Taxonomy ENVIRONMENT_VARIANT tag id (ADR-0013 SoT). */
  environmentTagId?: string;
  /** Denormalized indoor | outdoor | greenhouse. */
  environmentGroupSlug?: string;
  dimensions?: ILocationDimensions;
  seatLayoutMode?: ESeatLayoutMode;
  layoutMeta?: ILocationLayoutMeta;
  /** Derived aggregate (target); legacy UI may still read occupied_slots. */
  occupiedCount?: number;
  /** Feature tags (soil, shade) — not environment variant. */
  taxonomyTagIds?: string[];
  /** Legacy bridge until REW-03 backfill. */
  type?: ELocationType;
  environment?: ELocationSubType;
  specs?: TDynamicZone<TLocationSpecsBlock>;
  wateringType?: EWateringType;
  description?: string;
  /** @deprecated use seatLayoutMode + Seat */
  capacity?: number;
  /** @deprecated use occupiedCount */
  occupied_slots?: number;
}

/** Карточка локации с Nest (связи подгружаются отдельным запросом `readLocation`). */
export interface ILocationDetail extends ILocation {
  plantsInLocation?: { id: string; name: string }[];
  diariesInLocation?: { id: string; title?: string | null }[];
  seats?: ISeat[];
}

export interface ILocationDto extends Omit<ILocation, "id"> {
  documentId: string;
}
