import type { EPlantPhase } from "@/interfaces";

export const E_PHASE_LABELS: Record<EPlantPhase, string> = {
  germination: "Проращивание",
  vegetation: "Вегетация",
  flowering: "Цветение",
  flushing: "Флашинг",
  drying: "Сушка",
  dormancy: "Покой",
};
