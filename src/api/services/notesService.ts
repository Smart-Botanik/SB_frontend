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
  createNote: (plantId: string, data: INoteForm) =>
    authTransport
      .put<INote, INoteFormWithReadyPhotos>(buildUpCreateNoteApiUrl(plantId), {
        ...data,
        photos: data.photos?.map(({ uid, ...photo }) => photo),
      })
      .then((note) => ({ ...note, id: note.id + "" })),
  updateNote: (plantId: string, noteData: INote) =>
    authTransport
      .patch<INote>(buildUpUpdateNoteApiUrl(plantId, noteData.id), noteData)
      .then((note) => ({ ...note, id: note.id + "" })),
  deleteNote: (plantId: string, noteId: string) =>
    authTransport.delete(buildUpDeleteNoteApiUrl(plantId, noteId)),
};
