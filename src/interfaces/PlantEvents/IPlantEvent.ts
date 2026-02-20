import type { ETrainingType } from "@/core/enums";
import type { INutrientItem } from "../INutrient";
import type { IPhoto } from "../IPhoto";
import type { ITemperatureRecord } from "../Records";
import type { ISolution } from "../Notes/IWatering";

/** Тип события растения (соответствует enum в schema plant-event) */
export type EPlantEventType =
  | "note"
  | "watering"
  | "environment"
  | "training"
  | "booster"
  | "disease";

/** Компонент: параметры среды (влажность, свет, температура) */
export interface IEnvironmentComponent {
  humidity?: number;
  lightSchedule?: number;
  temperature?: ITemperatureRecord;
}

/** Компонент: тренировка (техника и описание) */
export interface ITrainingComponent {
  technique: ETrainingType;
  description?: string;
}

/** Компонент: полив (раствор, дренаж, удобрения) */
export interface IWateringComponent {
  solution?: ISolution;
  drainage?: ISolution;
  nutrients?: INutrientItem[];
}

/** Компонент: заметка (заголовок, описание, фото) */
export interface INoteComponent {
  title?: string;
  description?: string;
  photos?: IPhoto[];
}

/** Union тип payload для PlantEvent */
export type IPlantEventPayload =
  | IEnvironmentComponent
  | ITrainingComponent
  | IWateringComponent
  | INoteComponent;

/** Событие растения */
export interface IPlantEvent {
  documentId: string;
  eventDate: string;
  type: EPlantEventType;
  payload: IPlantEventPayload;
}
