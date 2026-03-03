import type { EPlantEventType } from "@/interfaces";

/** ID форм событий — для связи кнопки submit с формой (form attribute) */
export const PLANT_EVENT_FORM_IDS: Record<EPlantEventType, string> = {
  note: "note-event-form",
  watering: "watering-event-form",
  environment: "environment-event-form",
  training: "training-event-form",
  measurement: "measurement-event-form",
  health: "health-event-form",
  phase_change: "phase-change-event-form",
};

/** Типы событий растения, доступные для добавления */
export const PLANT_EVENT_TYPES: { value: EPlantEventType; label: string }[] = [
  { value: "note", label: "Заметка" },
  { value: "watering", label: "Полив" },
  { value: "environment", label: "Среда" },
  { value: "training", label: "Тренировка" },
  { value: "measurement", label: "Замеры" },
  { value: "health", label: "Здоровье" },
  { value: "phase_change", label: "Смена фазы" },
];
