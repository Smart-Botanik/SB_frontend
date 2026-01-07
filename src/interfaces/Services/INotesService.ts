import type { IPagination } from "../IApi";
import type { INote, INoteForm } from "../INote";

export interface INotesService {
  readNotes: (plantId: string, pagination: IPagination) => Promise<INote[]>;
  createNote: (plantId: string, data: INoteForm) => Promise<INote>;
  updateNote: (plantId: string, data: INote) => Promise<INote>;
  deleteNote: (plantId: string, noteId: string) => Promise<void>;
}
