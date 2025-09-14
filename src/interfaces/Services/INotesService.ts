import type { INote, INoteForm } from "../INote";
import type { IPagination } from "../IPagination";

export interface INotesService {
  readNotes: (diaryId: string, pagination: IPagination) => Promise<INote[]>;
  createNote: (diaryId: string, data: INoteForm) => Promise<INote>;
  updateNote: (diaryId: string, data: INote) => Promise<INote>;
  deleteNote: (diaryId: string, noteId: string) => Promise<void>;
}
