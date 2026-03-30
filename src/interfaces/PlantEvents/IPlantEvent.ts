import type { INutrientItem } from "../INutrient";
import type { IPhoto } from "../IPhoto";
import type { ISolution } from "../Notes/IWatering";
import type { ITemperatureRecord } from "../Records";
import type { ETrainingType } from "@/core/enums";

/** Тип события растения (соответствует enum в schema plant-event) */
export type EPlantEventType =
  | "note"
  | "watering"
  | "environment"
  | "training"
  | "measurement"
  | "health"
  | "phase_change";

/** Фаза роста растения */
export type EPlantPhase =
  | "germination"
  | "vegetation"
  | "flowering"
  | "flushing"
  | "drying"
  | "dormancy";

/** Компонент: смена фазы (phase, comment) — только для type=phase_change */
export interface IPhaseDetailsComponent {
  phase: EPlantPhase;
  comment?: string;
}

/** Компонент: параметры среды (влажность, свет, температура, описание, фото) */
export interface IEnvironmentComponent {
  humidity?: number;
  lightSchedule?: number;
  temperature?: ITemperatureRecord;
  description?: string;
  photos?: IPhoto[];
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

/** Категория проблемы здоровья (соответствует enum в events.health) */
export enum EHealthIssueCategory {
  Deficiency_N = "Deficiency_N",
  Deficiency_P = "Deficiency_P",
  Deficiency_K = "Deficiency_K",
  Deficiency_Ca_Mg = "Deficiency_Ca_Mg",
  Deficiency_Micro = "Deficiency_Micro",
  Pest_Spider_Mite = "Pest_Spider_Mite",
  Pest_Aphids = "Pest_Aphids",
  Pest_Gnat = "Pest_Gnat",
  Pest_Thrips = "Pest_Thrips",
  Disease_Mold = "Disease_Mold",
  Disease_Mildew = "Disease_Mildew",
  Disease_Root_Rot = "Disease_Root_Rot",
  Env_Light_Burn = "Env_Light_Burn",
  Env_Heat_Stress = "Env_Heat_Stress",
  Env_Overwatering = "Env_Overwatering",
  Env_Drought = "Env_Drought",
  Nutrient_Lockout = "Nutrient_Lockout",
  Nutrient_Burn = "Nutrient_Burn",
}

/** Степень серьёзности (health.severity) */
export enum EHealthSeverity {
  Low = "Low",
  Medium = "Medium",
  High = "High",
  Critical = "Critical",
}

/** Затронутые части растения */
export enum EHealthAffectedParts {
  Lower_Leaves = "Lower_Leaves",
  Upper_Leaves = "Upper_Leaves",
  New_Growth = "New_Growth",
  Whole_Plant = "Whole_Plant",
  Stems = "Stems",
  Roots = "Roots",
}

/** Компонент: замеры (высота, описание) */
export interface IMeasurementComponent {
  height: number;
  description?: string;
}

/** Компонент: здоровье (категория, степень, симптомы, лечение, фото) */
export interface IHealthComponent {
  issueCategory: EHealthIssueCategory;
  severity: EHealthSeverity;
  affectedParts?: EHealthAffectedParts;
  symptoms: string;
  treatment?: string;
  isResolved?: boolean;
  photos?: IPhoto[];
}

/** Union тип payload для PlantEvent */
export type IPlantEventPayload =
  | IEnvironmentComponent
  | ITrainingComponent
  | IWateringComponent
  | INoteComponent
  | IMeasurementComponent
  | IHealthComponent
  | IPhaseDetailsComponent;

/** Событие растения */
export interface IPlantEvent {
  documentId: string;
  eventDate: string;
  type: EPlantEventType;
  payload: IPlantEventPayload;
}
