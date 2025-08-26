import type { INote, INoteForm } from "../INote";

export interface INotesService {
  // readNotes: (diaryId: string) => Promise<INote[]>;
  createNote: (diaryId: string, data: INoteForm) => Promise<INote>;
  updateNote: (diaryId: string, data: INote) => Promise<INote>;
  deleteNote: (diaryId: string, noteId: string) => Promise<void>;
}
