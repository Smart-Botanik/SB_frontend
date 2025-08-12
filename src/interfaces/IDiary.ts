import type { INote } from "./INote";

export interface IDiary {
  id: string;
  title: string;
  created: string;
  description: string;
  poster: string;

  // tags: ITag[];
  notes: INote[];
  // photos: IPhoto[];
}

export interface IDiaryCommonInfo extends Omit<IDiary, "notes"> {}

export interface ICreateDiaryForm
  extends Pick<IDiary, "title" | "description" | "created"> {}

export interface ICreateDiaryDto extends ICreateDiaryForm {}

export interface IReadDiaryDto {
  diaryId?: string;
}
export interface IUpdateDiaryDto {
  diary: IDiary;
}

export interface IDeleteDiarytDto extends IReadDiaryDto {}
export interface IExportDiaryDto extends IReadDiaryDto {}
export interface IDiaryForm extends Omit<IDiary, "id"> {}
