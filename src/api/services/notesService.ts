import { authTransport } from "@/api";

import {
  buildUpCreateNoteApiUrl,
  buildUpUpdateNoteApiUrl,
  buildUpDeleteNoteApiUrl,
} from "@/utils";

import type {
  INotesService,
  INote,
  INoteForm,
  INoteFormWithReadyPhotos,
} from "@/interfaces";

export const notesService: INotesService = {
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
