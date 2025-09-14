import { authTransport } from "@/api";

import {
  buildUpCreateNoteApiUrl,
  buildUpDeleteNoteApiUrl,
  buildUpGetNotes,
  buildUpUpdateNoteApiUrl,
} from "@/utils";

import type {
  INotesService,
  INote,
  INoteForm,
  INoteFormWithReadyPhotos,
} from "@/interfaces";

const wait = (ms = 1000) => new Promise((resolve) => setTimeout(resolve, ms));

export const notesService: INotesService = {
  readNotes: async (diaryId, pagination) => {
    await wait(2500);

    return authTransport.get<INote[]>(buildUpGetNotes(diaryId, pagination));
  },
  createNote: (diaryId: string, data: INoteForm) =>
    authTransport
      .put<INote, INoteFormWithReadyPhotos>(buildUpCreateNoteApiUrl(diaryId), {
        ...data,
        photos: data.photos?.map(({ uid, ...photo }) => photo),
      })
      .then((note) => ({ ...note, id: note.id + "" })),
  updateNote: (diaryId: string, noteData: INote) =>
    authTransport
      .patch<INote>(buildUpUpdateNoteApiUrl(diaryId, noteData.id), noteData)
      .then((note) => ({ ...note, id: note.id + "" })),
  deleteNote: (diaryId: string, noteId: string) =>
    authTransport.delete(buildUpDeleteNoteApiUrl(diaryId, noteId)),
};
