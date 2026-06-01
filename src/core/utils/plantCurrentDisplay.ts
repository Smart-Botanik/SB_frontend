import {
  PLANT_CURRENT_FIELD_LABELS,
  PLANT_PERIOD_LABELS,
  PLANT_POT_TYPE_LABELS,
} from "@/core/constants/plantCreatedRegistry";

export type PlantCurrentRow = {
  key: string;
  label: string;
  value: string;
};

const isRecord = (value: unknown): value is Record<string, unknown> =>
  typeof value === "object" && value !== null && !Array.isArray(value);

const formatScalar = (key: string, value: unknown): string => {
  if (value == null || value === "") {
    return "—";
  }
  if (typeof value === "boolean") {
    return value ? "Да" : "Нет";
  }
  if (key === "potType" && typeof value === "string") {
    return PLANT_POT_TYPE_LABELS[value] ?? value;
  }
  if (key === "period" && typeof value === "string") {
    return PLANT_PERIOD_LABELS[value] ?? value;
  }
  if (key === "last_watered_at" && typeof value === "string") {
    try {
      return new Date(value).toLocaleString("ru-RU");
    } catch {
      return value;
    }
  }
  if (typeof value === "number") {
    return String(value);
  }
  if (typeof value === "string") {
    return value;
  }
  return JSON.stringify(value);
};

/** Flatten `Plant.current` into labeled rows for read-only UI. */
export const buildPlantCurrentRows = (
  current: Record<string, unknown> | undefined,
): PlantCurrentRow[] => {
  if (!current) {
    return [];
  }

  const rows: PlantCurrentRow[] = [];
  const preferredOrder = [
    "name",
    "itemLabel",
    "productId",
    "period",
    "potType",
    "potSize",
    "notes",
    "description",
    "last_watered_at",
    "last_ph",
    "last_ppm",
  ];

  const seen = new Set<string>();

  for (const key of preferredOrder) {
    if (!(key in current)) continue;
    seen.add(key);
    rows.push({
      key,
      label: PLANT_CURRENT_FIELD_LABELS[key] ?? key,
      value: formatScalar(key, current[key]),
    });
  }

  for (const [key, value] of Object.entries(current)) {
    if (seen.has(key) || key.startsWith("_")) continue;
    if (isRecord(value) || Array.isArray(value)) {
      rows.push({
        key,
        label: PLANT_CURRENT_FIELD_LABELS[key] ?? key,
        value: JSON.stringify(value),
      });
      continue;
    }
    rows.push({
      key,
      label: PLANT_CURRENT_FIELD_LABELS[key] ?? key,
      value: formatScalar(key, value),
    });
  }

  return rows;
};
