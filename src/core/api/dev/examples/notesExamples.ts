import dayjs from "dayjs";

import { generateProduct } from "./productsExample";
import { tagsExample } from "./tagsExample";
import { generateTemperatureRecord } from "./unitExamples";

import type { INote, INoteForm } from "@/interfaces";

import {
  EBrandCategory,
  ENutrientUnit,
  EPeriod,
  EProductCategory,
  ETdsUnit,
  EVolumeUnit,
} from "@/core/enums";

export const generateNote = (fields: Partial<INote> = {}): INote => ({
  id: "note-id-1",
  plant: {
    id: "plant-id-1",
  },
  title: "Note Title 1",
  createdAt: "2023-12-01T15:10:03+03:00",
  description: "description",
  poster: {
    url: "https://zos.alipayobjects.com/rmsportal/jkjgkEfvpUPVyRjUImniVslZfWPnJuuZ.png",
  },
  period: EPeriod.VEGA,
  dayOrder: 1,
  weekOrder: 1,
  height: 120,
  lightSchedule: 18,
  // lampDistance: 60,
  temperature: generateTemperatureRecord({ value: 24 }),
  humidity: 40,
  watering: [
    {
      id: "watering-item-id-1",
      createdTime: "12:00",
      nutrients: [
        {
          product: generateProduct({
            category: EProductCategory.NUTRIENT,
            name: "Coco A",
            brand: {
              id: "brand-simplex",
              name: "Simplex",
              category: EBrandCategory.NUTRIENT,
              avatar: { url: "" },
            },
          }),
          amount: { value: 2, unit: ENutrientUnit.MLL },
        },
        {
          product: generateProduct({
            category: EProductCategory.NUTRIENT,
            name: "Coco B",
            brand: {
              id: "brand-simplex",
              name: "Simplex",
              category: EBrandCategory.NUTRIENT,
              avatar: { url: "" },
            },
          }),
          amount: { value: 2, unit: ENutrientUnit.MLL },
        },
      ],
      solution: {
        ph: { value: 6.5 },
        tds: {
          unit: ETdsUnit.PPM,
          value: 1050,
        },
        volume: {
          unit: EVolumeUnit.L,
          value: 2,
        },
      },
      drainage: {
        ph: { value: 6.6 },
        tds: {
          unit: ETdsUnit.PPM,
          value: 980,
        },
        volume: {
          unit: EVolumeUnit.L,
          value: 0.6,
        },
      },

      createdAt: "10.10.2025",
    },
  ],
  tags: [...tagsExample.slice(0, 2)],
  ...fields,
});

export const generateNotes = (size = 1) => {
  return Array.from({ length: size }).map((_, i) =>
    generateNote({
      id: `note-id-${i}`,
      title: `Note Title ${i}`,
    })
  );
};

export const generateNoteForm = (fields: Partial<INoteForm>): INoteForm => {
  const createdAt = fields.createdAt
    ? dayjs(fields.createdAt, "DD.MM.YY").toISOString()
    : "2023-12-01T12:10:03.000Z";

  return {
    title: "",
    description: "",
    photos: [],
    // tags: [],
    ...fields,
    createdAt,
  };
};

export const noteExample: INote = generateNote();
