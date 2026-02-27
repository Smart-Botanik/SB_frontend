import type { IPhoto } from "../IPhoto";
import type { IPlantEvent } from "./IPlantEvent";

export interface IDailyReportNote {
  eventDate: string;
  text: string;
  source: "description" | "symptoms";
}

export interface IDailyReport {
  totalVolumeIn: number;
  totalVolumeOut: number;
  dayPhotos: IPhoto[];
  lastMeasurementHeight: number | null;
  dayStatus: "Ok" | "Warning";
  notes: IDailyReportNote[];
  events: IPlantEvent[];
  wateringEvents: IPlantEvent[];
  healthEvents: IPlantEvent[];
}
