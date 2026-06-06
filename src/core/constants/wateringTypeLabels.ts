import type { EWateringType } from "@/core/enums";

export const WATERING_TYPE_LABELS: Record<EWateringType | string, string> = {
  manual: "Ручной полив",
  drip: "Капельный",
  hydroponics: "Гидропоника",
  aeroponics: "Аэропоника",
};

export function formatWateringTypeLabel(value?: string | null): string | null {
  if (!value?.trim()) {
    return null;
  }
  return WATERING_TYPE_LABELS[value] ?? value;
}
