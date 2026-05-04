import type { INutrientItem } from "@/interfaces";
import { ENutrientUnit } from "@/core/enums";
import type { WateringNutrientAmount, WateringNutrientItem } from "@growing/contracts";

export type LegacyWateringNutrientInput = {
  nutrient_amount?: WateringNutrientAmount;
  product?: string;
};

type NutrientFormUnit = NonNullable<INutrientItem["amount"]>["unit"];

const toFiniteNumber = (value: unknown): number | undefined => {
  if (value == null || value === "") return undefined;
  const numericValue = typeof value === "number" ? value : Number(value);
  return Number.isFinite(numericValue) ? numericValue : undefined;
};

const getProductDocumentId = (product: INutrientItem["product"]): string | undefined => {
  const documentId = (product as { documentId?: unknown } | null)?.documentId;
  return typeof documentId === "string" && documentId.trim() ? documentId : undefined;
};

const getProductLabel = (product: INutrientItem["product"]): string | undefined => {
  if (!product) return undefined;
  return [product.brand?.name, product.name].filter(Boolean).join(" / ") || undefined;
};

const toWateringNutrientUnit = (unit?: NutrientFormUnit): WateringNutrientAmount["unit"] => {
  switch (unit) {
    case ENutrientUnit.MLG:
      return "mlg";
    case ENutrientUnit.TSPL:
      return "tpsl";
    case ENutrientUnit.MLL:
    default:
      return "mll";
  }
};

export const mapNutrientsFormToWateringPayload = (
  nutrients?: INutrientItem[] | null
): WateringNutrientItem[] =>
  (nutrients ?? []).flatMap(item => {
    const value = toFiniteNumber(item.amount?.value);
    const productId = item.product?.id;
    const productDocumentId = getProductDocumentId(item.product);
    const productLabel = getProductLabel(item.product);

    if (!productId && !productDocumentId && value == null) {
      return [];
    }

    return [
      {
        ...(value != null
          ? {
              nutrient_amount: {
                value,
                unit: toWateringNutrientUnit(item.amount?.unit),
              },
            }
          : {}),
        ...(productId ? { productId } : {}),
        ...(productDocumentId ? { productDocumentId } : {}),
        ...(productLabel ? { product: productLabel } : {}),
      },
    ];
  });

export const mapNutrientsFormToLegacyPlantEventInput = (
  nutrients?: INutrientItem[] | null
): LegacyWateringNutrientInput[] =>
  mapNutrientsFormToWateringPayload(nutrients).map(item => {
    const product = item.productDocumentId ?? item.productId;
    return {
      ...(item.nutrient_amount ? { nutrient_amount: item.nutrient_amount } : {}),
      ...(product ? { product } : {}),
    };
  });
