import type { TDynamicZone } from "../DynamicZone";
import type { ELocationStatus, ELocationSubType, ELocationType } from "../Locations/LocationEnums";
import type { TLocationSpecsBlock } from "../Locations/ILocation";
import type { TCultivationUnitCurrent } from "@/core/utils/cultivationUnitCurrentUtils";

export interface ICultivationUnitMediaRef {
  id: string;
  url: string;
}

export interface ICultivationUnitTaxonomyTag {
  id: string;
  key: string;
  label: string;
  namespace?: string;
}

export interface ICultivationUnitBrandSummary {
  id: string;
  name: string;
  category?: string;
  avatarUrl?: string;
}

export interface ICultivationUnitProductSummary {
  id: string;
  name: string;
  category?: string;
  avatarUrl?: string;
  brand?: ICultivationUnitBrandSummary;
  taxonomyTags?: ICultivationUnitTaxonomyTag[];
}

export interface ICultivationUnit {
  id: string;
  name: string;
  status: ELocationStatus;
  primaryLocationId?: string;
  primaryLocationName?: string;
  type?: ELocationType;
  environment?: ELocationSubType;
  specs?: TDynamicZone<TLocationSpecsBlock>;
  capacity?: number;
  occupied_slots?: number;
  current?: TCultivationUnitCurrent;
  coverPhoto?: ICultivationUnitMediaRef | null;
  enclosureProduct?: ICultivationUnitProductSummary;
  taxonomyTags?: ICultivationUnitTaxonomyTag[];
}

export interface ICultivationUnitDetail extends ICultivationUnit {
  plantsInUnit?: { id: string; name: string }[];
  placementLocations?: { id: string; name: string; role: string }[];
  diariesInUnit?: { id: string; title?: string | null }[];
}
