import type { TAirFilterType } from "../Locations/ILocation";

export interface IEquipmentAirFilter {
  product?: {
    documentId?: string;
    name?: string;
  };
  width?: number;
  height?: number;
  depth?: number;
  filterType?: TAirFilterType;
  airflowCapacity?: number;
}
