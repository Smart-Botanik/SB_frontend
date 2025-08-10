import type { INote, INoteForm } from "./INote";

export interface INotesService {
  createNote: (plantId: string, data: INoteForm) => Promise<INote>;
  updateNote: (plantId: string, data: INote) => Promise<INote>;
  deleteNote: (plantId: string, noteId: string) => Promise<void>;
}
