import { ETrainingType } from "@/core/enums";
import type { EPlantEventType } from "@/interfaces";

/** Подписи техник для отображения в календаре */
export const E_TRAINING_LABELS: Record<ETrainingType, string> = {
  [ETrainingType.LST]: "LST",
  [ETrainingType.HST]: "HST",
  [ETrainingType.SOG]: "SOG",
  [ETrainingType.SCROG]: "Scrog",
  [ETrainingType.TOPPING]: "Topping",
  [ETrainingType.FIMMING]: "Fimming",
  [ETrainingType.MAINLAINING]: "Mainlining",
  [ETrainingType.DEFOLIATION]: "Дефолиация",
  [ETrainingType.PERIOD1212]: "12/12",
};

/** Типы событий, доступные для добавления в календаре */
export const PLANT_EVENT_TYPES: { value: EPlantEventType; label: string }[] = [
  { value: "note", label: "Заметка" },
  { value: "watering", label: "Полив" },
  { value: "environment", label: "Среда" },
  { value: "training", label: "Тренировка" },
];
