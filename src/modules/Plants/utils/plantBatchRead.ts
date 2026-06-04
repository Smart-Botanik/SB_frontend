import type { PlantPeriodPhase, PlantPotType } from "@growing/contracts";
import type { UxCreateBatchItem, UxPlantBatchReadPlantRow } from "@growing/ui";

const isRecord = (value: unknown): value is Record<string, unknown> =>
  typeof value === "object" && value !== null && !Array.isArray(value);

/** Keys sometimes written by plant projection / create payloads. */
const AVATAR_URL_KEYS = ["productAvatarUrl", "avatarUrl", "posterUrl", "imageUrl"] as const;

export function extractAvatarUrlFromPlantCurrent(current: unknown): string | undefined {
  if (!isRecord(current)) {
    return undefined;
  }
  for (const key of AVATAR_URL_KEYS) {
    const v = current[key];
    if (typeof v === "string" && v.trim()) {
      return v.trim();
    }
  }
  return undefined;
}

function productLabelFromCurrent(current: unknown): string {
  if (!isRecord(current)) {
    return "";
  }
  const v = current.productLabel;
  return typeof v === "string" ? v.trim() : "";
}

function productAvatarUrlFromCurrent(current: unknown): string | undefined {
  if (!isRecord(current)) {
    return undefined;
  }
  const v = current.productAvatarUrl;
  if (typeof v === "string" && v.trim()) {
    return v.trim();
  }
  return undefined;
}

function displayQuantityFromCurrent(current: unknown): number {
  if (!isRecord(current)) {
    return 1;
  }
  const q = current.quantity;
  if (typeof q === "number" && Number.isFinite(q) && q >= 1) {
    return Math.floor(q);
  }
  if (typeof q === "string" && q.trim()) {
    const n = Number(q);
    if (Number.isFinite(n) && n >= 1) {
      return Math.floor(n);
    }
  }
  return 1;
}

function itemLabelFromCurrent(current: unknown): string {
  if (!isRecord(current)) {
    return "";
  }
  const v = current.itemLabel;
  return typeof v === "string" ? v.trim() : "";
}

export function mapPlantToBatchReadRow(plant: {
  id: string;
  name: string;
  createdAt: string;
  current?: unknown;
}): UxPlantBatchReadPlantRow {
  const c = plant.current;
  const productLabel = productLabelFromCurrent(c);
  const productAvatarUrl =
    productAvatarUrlFromCurrent(c) ??
    (productLabel ? extractAvatarUrlFromPlantCurrent(c) : undefined);
  return {
    id: plant.id,
    name: plant.name,
    createdAtIso: plant.createdAt,
    avatarUrl: extractAvatarUrlFromPlantCurrent(c),
    quantity: displayQuantityFromCurrent(c),
    itemLabel: itemLabelFromCurrent(c),
    productLabel: productLabel || undefined,
    productAvatarUrl,
    period: normalizePeriodPhase(isRecord(c) ? c.period : undefined),
  };
}

function normalizePotType(raw: unknown): PlantPotType | "" {
  const v = typeof raw === "string" ? raw.trim() : "";
  if (v === "growBag" || v === "airPot" || v === "standart" || v === "plastic") {
    return v;
  }
  return "";
}

function normalizePeriodPhase(raw: unknown): PlantPeriodPhase | "" {
  const v = typeof raw === "string" ? raw.trim() : "";
  if (v === "germination" || v === "vegetation" || v === "bloom" || v === "harvest") {
    return v;
  }
  return "";
}

/** One table row per existing plant when opening the batch editor (quantity = 1, `sourcePlantId` set). */
export function mapPlantToUxBatchInitialItem(plant: {
  id: string;
  name: string;
  current?: unknown;
}): Omit<UxCreateBatchItem, "id"> {
  const c = isRecord(plant.current) ? plant.current : {};
  return {
    name: plant.name,
    quantity: 1,
    itemLabel: typeof c.itemLabel === "string" ? c.itemLabel : "",
    productId: typeof c.productId === "string" ? c.productId : "",
    productLabel: typeof c.productLabel === "string" ? c.productLabel : "",
    productAvatarUrl: extractAvatarUrlFromPlantCurrent(plant.current) ?? "",
    productSubtitle: typeof c.productSubtitle === "string" ? c.productSubtitle : "",
    potType: normalizePotType(c.potType),
    potSize: c.potSize != null && c.potSize !== "" ? String(c.potSize) : "",
    period: normalizePeriodPhase(c.period),
    sourcePlantId: plant.id,
  };
}
