import type { UxWateringFormValue, UxWateringNutrientRow } from "@growing/ui";

import type { INutrientItem, ISolution } from "@/interfaces";

import { mapNutrientsFormToWateringPayload } from "@/core/api/adapters/wateringNutrientsAdapter";
import { ENutrientUnit, EBrandCategory, EProductCategory, ETdsUnit, EVolumeUnit } from "@/core/enums";

type WateringFormItem = {
  solution?: ISolution;
  drainage?: ISolution;
  nutrients?: INutrientItem[];
};

const toNumber = (value: unknown): number | undefined => {
  if (value == null || value === "") return undefined;
  const n = typeof value === "number" ? value : Number(value);
  return Number.isFinite(n) ? n : undefined;
};

export const NUTRIENT_UNIT_OPTIONS: Array<{ value: ENutrientUnit; label: string }> = [
  { value: ENutrientUnit.MLL, label: "мл/л" },
  { value: ENutrientUnit.MLG, label: "мл/гал" },
  { value: ENutrientUnit.TSPL, label: "ч.л./л" },
];

export const tdsUnitLabel = (unit: ETdsUnit): string => {
  switch (unit) {
    case ETdsUnit.EC:
      return "EC";
    case ETdsUnit.TDS:
      return "TDS";
    case ETdsUnit.PPM:
    default:
      return "ppm";
  }
};

export const volumeUnitLabel = (unit: EVolumeUnit): string =>
  unit === EVolumeUnit.GAL ? "гал" : "л";

const mapSolutionToUx = (solution?: ISolution) => ({
  ph: toNumber(solution?.ph?.value),
  tds: toNumber(solution?.tds?.value),
  volume: toNumber(solution?.volume?.value),
});

const mapNutrientToUx = (item: INutrientItem, index: number): UxWateringNutrientRow => ({
  id: item.id ?? `nutrient-${index}`,
  productId: item.product?.id,
  productName: item.product?.name,
  productSubtitle: item.product?.brand?.name,
  productAvatarUrl: item.product?.avatar?.url,
  amount: toNumber(item.amount?.value),
  amountUnit: item.amount?.unit,
});

export const mapWateringItemToUx = (item?: WateringFormItem): UxWateringFormValue => ({
  solution: mapSolutionToUx(item?.solution),
  drainage: mapSolutionToUx(item?.drainage),
  nutrients: (item?.nutrients ?? []).map(mapNutrientToUx),
});

const mapUxSolutionToForm = (
  branch: UxWateringFormValue["solution"],
  units: { tdsUnit: ETdsUnit; volumeUnit: EVolumeUnit },
): ISolution => {
  const result: ISolution = {};
  if (branch.ph != null) {
    result.ph = { value: branch.ph };
  }
  if (branch.tds != null) {
    result.tds = { value: branch.tds, unit: units.tdsUnit };
  }
  if (branch.volume != null) {
    result.volume = { value: branch.volume, unit: units.volumeUnit };
  }
  return result;
};

const mapUxNutrientToForm = (row: UxWateringNutrientRow): INutrientItem => ({
  id: row.id,
  product:
    row.productId || row.productName
      ? ({
          id: row.productId ?? "",
          name: row.productName ?? "",
          category: EProductCategory.NUTRIENT,
          brand: {
            id: "",
            name: row.productSubtitle ?? "",
            category: EBrandCategory.NUTRIENT,
            avatar: { url: "" },
          },
          avatar: { url: row.productAvatarUrl ?? "" },
        } satisfies INutrientItem["product"])
      : null,
  amount:
    row.amount != null
      ? {
          value: row.amount,
          unit: (row.amountUnit as ENutrientUnit) ?? ENutrientUnit.MLL,
        }
      : undefined,
});

export const mapUxToWateringItem = (
  value: UxWateringFormValue,
  units: { tdsUnit: ETdsUnit; volumeUnit: EVolumeUnit },
): WateringFormItem => ({
  solution: mapUxSolutionToForm(value.solution, units),
  drainage: mapUxSolutionToForm(value.drainage, units),
  nutrients: value.nutrients
    .filter(row => row.productId || row.productName || row.amount != null)
    .map(mapUxNutrientToForm),
});

export const mapUxNutrientsToWateringPayload = (nutrients: UxWateringNutrientRow[]) =>
  mapNutrientsFormToWateringPayload(
    nutrients
      .filter(row => row.productId || row.productName || row.amount != null)
      .map(mapUxNutrientToForm),
  );

export const WATERING_FORM_LABELS = {
  solutionTitle: "Раствор",
  drainageTitle: "Дренаж",
  nutrientsTitle: "Компот",
  phPlaceholder: "pH",
  tdsPlaceholder: "TDS",
  volumePlaceholder: "Объём",
  addNutrient: "Добавить удобрение",
  amountPlaceholder: "Кол-во",
  unitPlaceholder: "Ед.",
  removeNutrientAria: "Удалить удобрение",
} as const;
