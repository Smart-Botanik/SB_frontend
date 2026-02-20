import type { EPlantEventType } from "@/interfaces";

/** Типы событий растения, доступные для добавления */
export const PLANT_EVENT_TYPES: { value: EPlantEventType; label: string }[] = [
  { value: "note", label: "Заметка" },
  { value: "watering", label: "Полив" },
  { value: "environment", label: "Среда" },
  { value: "training", label: "Тренировка" },
];
