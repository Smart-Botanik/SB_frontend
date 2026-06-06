import type { TDynamicZone } from "../DynamicZone";
import type { ELocationStatus, ELocationSubType, ELocationType } from "../Locations/LocationEnums";
import type { TLocationSpecsBlock } from "../Locations/ILocation";

export interface ICultivationUnit {
  id: string;
  name: string;
  status: ELocationStatus;
  primaryLocationId: string;
  primaryLocationName?: string;
  type?: ELocationType;
  environment?: ELocationSubType;
  specs?: TDynamicZone<TLocationSpecsBlock>;
  capacity?: number;
  occupied_slots?: number;
}

export interface ICultivationUnitDetail extends ICultivationUnit {
  plantsInUnit?: { id: string; name: string }[];
  placementLocations?: { id: string; name: string; role: string }[];
}
