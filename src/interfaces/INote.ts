import type { ITag } from "./ITag";
import type { IPhoto, IPhotoData } from "./IPhoto";

export interface INote {
  id: string;
  title: string;
  created: string;
  description: string;
  tags: ITag[];
  photos?: IPhoto[];
}

export interface INoteForm extends Omit<INote, "id" | "photos"> {
  photos?: IPhoto[];
}
export interface INoteFormWithReadyPhotos extends Omit<INoteForm, "photos"> {
  photos?: IPhotoData[];
}

export interface ICreateNoteDto {
  diaryId: string;
  noteForm: INoteForm;
}

export interface ICreateNoteRequestDto
  extends Pick<ICreateNoteDto, "diaryId"> {}

export interface IUpdateNoteDto {
  diaryId: string;
  noteData: INote;
}

export interface IDeleteNoteDto {
  diaryId: string;
  noteId: string;
}
