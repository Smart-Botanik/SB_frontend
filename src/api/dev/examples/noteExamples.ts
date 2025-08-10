import dayjs from "dayjs";

import type { INote, INoteForm } from "@/interfaces";

// import { tagExample } from './tagExamples';

export const generateNote = (fields: Partial<INote> = {}): INote => ({
  id: "1",
  title: "Note Title 1",
  created: "2023-12-01T15:10:03+03:00",
  description: "description",
  // tags: [tagExample],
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

export const generateNoteForm = (fields: Partial<INoteForm>): INoteForm => {
  const created = fields.created
    ? dayjs(fields.created, "DD.MM.YY").toISOString()
    : "2023-12-01T12:10:03.000Z";

  return {
    title: "",
    description: "",
    photos: [],
    tags: [],
    ...fields,
    created,
  };
};

export const noteExample: INote = generateNote();
