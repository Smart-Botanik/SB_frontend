import type { TCropKind } from "@/interfaces";

export const CROP_KIND_TAXONOMY_LABELS: Record<TCropKind, string> = {
  TOMATO: "Помидоры",
  ZUCCHINI: "Кабачки",
  EGGPLANT: "Баклажаны",
  CUCUMBER: "Огурцы",
};

export const CROP_KIND_TAXONOMY_OPTIONS = (
  Object.entries(CROP_KIND_TAXONOMY_LABELS) as Array<[TCropKind, string]>
).map(([value, label]) => ({ value, label }));
