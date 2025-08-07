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
  plantId: string;
  noteForm: INoteForm;
}

export interface ICreateNoteRequestDto
  extends Pick<ICreateNoteDto, "plantId"> {}

export interface IUpdateNoteDto {
  plantId: string;
  noteData: INote;
}

export interface IDeleteNoteDto {
  plantId: string;
  noteId: string;
}
