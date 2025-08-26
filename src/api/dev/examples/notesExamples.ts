import dayjs from "dayjs";

import type { INote, INoteForm } from "@/interfaces";

import { EPeriod, ETrainingType } from "@/enums";
import {
  generateLengthRecord,
  generateTdsRecord,
  generateTemperatureRecord,
  generateVolumeRecord,
} from "./unitExamples";

// import { tagExample } from './tagExamples';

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
    height: generateLengthRecord({ value: 120 }),
    lightSchedule: 18,
    temp: generateTemperatureRecord({ value: 24 }),
    pH: 6.0,
    tds: generateTdsRecord({ value: 623 }),
    humidity: 40,
    smell: "0",
    solutionTemp: generateTemperatureRecord({ value: 26 }),
    substrateTemp: generateTemperatureRecord({ value: 25 }),
    nightAirTemp: generateTemperatureRecord({ value: 22 }),
    potSize: generateVolumeRecord({ value: 10 }),
    lampDistance: generateLengthRecord({ value: 60 }),
    co2: 400,
    volume: generateVolumeRecord({ value: 2 }),
    techniques: [
      ETrainingType.DEFOLIATION,
      ETrainingType.FIMMING,
      ETrainingType.HST,
      ETrainingType.LST,
      ETrainingType.MAINLAINING,
      ETrainingType.PERIOD1212,
      ETrainingType.SCROG,
      ETrainingType.SOG,
      ETrainingType.TOPPING,
    ],
  },
  nutrients: [],
  photos: [
    {
      uid: "-1",
      name: "photo-name",
      url: "https://zos.alipayobjects.com/rmsportal/jkjgkEfvpUPVyRjUImniVslZfWPnJuuZ.png",
    },
    {
      uid: "-1",
      name: "photo-name",
      url: "https://zos.alipayobjects.com/rmsportal/jkjgkEfvpUPVyRjUImniVslZfWPnJuuZ.png",
    },
  ],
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
