import type { INote } from "./INote";
import type { IPhoto } from "./IPhoto";
import type { ITag } from "./ITag";

export interface IDiary {
  id: string;
  title: string;
  created: string;
  description: string;
  poster: string;

  tags: ITag[];
  notes: INote[];
  photos: IPhoto[];
}

export interface IDiaryCommonInfo extends Omit<IDiary, "notes"> {}

export interface ICreateDiaryForm
  extends Pick<IDiary, "title" | "description" | "tags" | "created"> {}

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
