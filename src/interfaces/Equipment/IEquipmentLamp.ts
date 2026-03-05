import type { ELampType } from "./ELampType";

export interface IEquipmentLamp {
  product?: {
    documentId?: string;
    name?: string;
  };
  type?: ELampType;
  wattage?: number;
  width?: number;
  length?: number;
  thickness?: number;
  count?: number;
}
