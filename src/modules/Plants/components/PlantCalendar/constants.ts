import { ETrainingType } from "@/core/enums";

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
