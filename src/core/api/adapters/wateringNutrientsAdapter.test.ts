import { describe, expect, it } from "vitest";

import {
  mapNutrientsFormToLegacyPlantEventInput,
  mapNutrientsFormToWateringPayload,
} from "./wateringNutrientsAdapter";

import type { INutrientItem } from "@/interfaces";
import { ENutrientUnit } from "@/core/enums";

const nutrient = (overrides: Partial<INutrientItem> = {}): INutrientItem =>
  ({
    amount: { value: "10", unit: ENutrientUnit.MLG },
    product: {
      id: "product-1",
      name: "Bloom A",
      brand: { id: "brand-1", name: "Advanced Nutrients" },
    },
    ...overrides,
  }) as INutrientItem;

describe("wateringNutrientsAdapter", () => {
  it("maps form nutrients to canonical watering payload nutrients", () => {
    expect(mapNutrientsFormToWateringPayload([nutrient()])).toEqual([
      {
        nutrient_amount: { value: 10, unit: ENutrientUnit.MLG },
        productId: "product-1",
        product: "Advanced Nutrients / Bloom A",
      },
    ]);
  });

  it("uses ml/l as the default nutrient unit", () => {
    expect(
      mapNutrientsFormToWateringPayload([
        nutrient({ amount: { value: "5" as unknown as number } }),
      ])[0]?.nutrient_amount
    ).toEqual({ value: 5, unit: ENutrientUnit.MLL });
  });

  it("filters fully empty nutrient rows", () => {
    expect(mapNutrientsFormToWateringPayload([{ product: null }])).toEqual([]);
  });

  it("maps canonical nutrients to legacy plant event input", () => {
    expect(
      mapNutrientsFormToLegacyPlantEventInput([
        nutrient({
          product: {
            id: "product-1",
            documentId: "product-document-1",
            name: "Bloom A",
            brand: { id: "brand-1", name: "Advanced Nutrients" },
          } as unknown as INutrientItem["product"],
        }),
      ])
    ).toEqual([
      {
        nutrient_amount: { value: 10, unit: ENutrientUnit.MLG },
        product: "product-document-1",
      },
    ]);
  });
});
