import dayjs from "dayjs";

import type { INote, INoteForm } from "@/interfaces";

import {
  EPeriod,
  EProductCategory,
  ETdsUnit,
  ETrainingType,
  EVolumeUnit,
} from "@/enums";
import {
  generateLengthRecord,
  generateTdsRecord,
  generateTemperatureRecord,
  generateVolumeRecord,
} from "./unitExamples";

import { tagsExample } from "./tagsExample";
import { generateProduct } from "./productsExample";

export const generateNote = (fields: Partial<INote> = {}): INote => ({
  id: "note-id-1",
  title: "Note Title 1",
  created: "2023-12-01T15:10:03+03:00",
  description: "description",
  poster:
    "https://zos.alipayobjects.com/rmsportal/jkjgkEfvpUPVyRjUImniVslZfWPnJuuZ.png",
  status: {
    period: EPeriod.VEGA,
    dayOrder: 1,
    weekOrder: 1,
    height: 120,
    lightSchedule: 18,
    // lampDistance: 60,
    temp: generateTemperatureRecord({ value: 24 }),
    humidity: 40,
    watering: [
      {
        id: "watering-item-id-1",
        nutrients: [
          {
            ...generateProduct({
              category: EProductCategory.NUTRIENT,
              brand_name: "Simplex",
              name: "Coco A",
            }),
            value: 2,
          },
          {
            ...generateProduct({
              category: EProductCategory.NUTRIENT,
              brand_name: "Simplex",
              name: "Coco B",
            }),
            value: 2,
          },
        ],
        solution: {
          pH: 6.5,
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
          pH: 6.6,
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
      {
        id: "watering-item-id-2",
        nutrients: [{ ...generateProduct(), value: 2 }],
        createdAt: "10.10.2025",
        solution: {
          pH: 6.5,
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
          pH: 6.6,
          tds: {
            unit: ETdsUnit.PPM,
            value: 980,
          },
          volume: {
            unit: EVolumeUnit.L,
            value: 0.6,
          },
        },
      },
    ],
    tags: [...tagsExample.slice(0, 2)],
  },
  // photos: [
  //   {
  //     uid: "-1",
  //     name: "photo-name",
  //     url: "https://zos.alipayobjects.com/rmsportal/jkjgkEfvpUPVyRjUImniVslZfWPnJuuZ.png",
  //   },
  //   {
  //     uid: "-1",
  //     name: "photo-name",
  //     url: "https://zos.alipayobjects.com/rmsportal/jkjgkEfvpUPVyRjUImniVslZfWPnJuuZ.png",
  //   },
  // ],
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
  const created = fields.created
    ? dayjs(fields.created, "DD.MM.YY").toISOString()
    : "2023-12-01T12:10:03.000Z";

  return {
    title: "",
    description: "",
    photos: [],
    // tags: [],
    ...fields,
    created,
  };
};

export const noteExample: INote = generateNote();
