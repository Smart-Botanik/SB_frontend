import { calcDayCount, getDayCountLabel } from "./calcDayCount";

import type { IDiary, IPhoto, INote } from "@/interfaces";

export const makeDiaryGallery = (diary?: IDiary) => {
  if (diary) {
    // const diaryCreated = diary.created;
    // const notePhotos = diary.notes
    //   .map((note) => {
    //     const noteCreated = note.created;
    //     return {
    //       ...note,
    //       dayCount: calcDayCount(diaryCreated, noteCreated),
    //     };
    //   })
    //   .reduce((acc, cur) => {
    //     const note = cur as INote & { dayCount: number };
    //     const photos =
    //       note.photos?.map((photo) => ({
    //         ...photo,
    //         name: getDayCountLabel(note.dayCount),
    //       })) || [];
    //     return [...acc, ...photos];
    //   }, [] as IPhoto[]);
    // const diaryPhotos = diary.photos;
    // return [...notePhotos, ...diaryPhotos];
  }

  return [];
};
