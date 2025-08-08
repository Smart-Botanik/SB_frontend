import { calcDayCount, getDayCountLabel } from "./calcDayCount";

import type { IPlant, IPhoto, INote } from "@/interfaces";

export const makePlantGallery = (plant?: IPlant) => {
  if (plant) {
    const plantCreated = plant.created;
    const notePhotos = plant.notes
      .map((note) => {
        const noteCreated = note.created;

        return {
          ...note,
          dayCount: calcDayCount(plantCreated, noteCreated),
        };
      })
      .reduce((acc, cur) => {
        const note = cur as INote & { dayCount: number };
        const photos =
          note.photos?.map((photo) => ({
            ...photo,
            name: getDayCountLabel(note.dayCount),
          })) || [];

        return [...acc, ...photos];
      }, [] as IPhoto[]);

    const plantPhotos = plant.photos;

    return [...notePhotos, ...plantPhotos];
  }

  return [];
};
