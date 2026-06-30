import type { ESeatLayoutMode } from "./LocationEnums";

export type ESeatStatus = "active" | "archived";

export interface ISeatPosition {
  row: number;
  col: number;
}

export interface ISeat {
  id: string;
  locationId: string;
  label: string;
  width?: number;
  depth?: number;
  height?: number;
  position?: ISeatPosition;
  taxonomyTagIds?: string[];
  status: ESeatStatus;
  plantId?: string;
}

export type { ESeatLayoutMode };
