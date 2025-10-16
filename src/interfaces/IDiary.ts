import type { INote } from "./INote";
import type { IProduct } from "./IProduct";
import type { StrapiGraphQLResponse } from "./IStrapiApi";
import type { ERoomType, EWateringType } from "@/enums";

export interface IDiary {
  id: string;
  title: string;
  created: string;
  description: string;
  poster: string;
  plants: IProduct[];
  tents: IProduct[];
  vegetationLamps: IProduct[];
  bloomLamps: IProduct[];
  // ventilationFans: IProduct[];
  // airConditioners: IProduct[];
  // airFilters: IProduct[];
  wateringType: EWateringType;
  substrates: IProduct[];
  roomType: ERoomType;

  notes: INote[];
  // photos: IPhoto[];
}

export interface IDiaryDto extends Omit<IDiary, "id"> {
  documentId: string;
}

export interface IDiaryPage extends IDiary {
  nutrients: IProduct[];
}

export interface IDiaryData extends Pick<IDiary, "title" | "created" | "description" | "poster"> {}

export interface IDiaryPreview
  extends Pick<IDiary, "id" | "title" | "created" | "description" | "poster"> {}

export interface IGetDiariesPreviewsDtoResponse
  extends StrapiGraphQLResponse<IDiaryPreview[], "diaries"> {}

export interface IDiaryCommonInfo extends Omit<IDiary, "notes"> {}

export interface ICreateDiaryForm
  extends Pick<IDiary, "title" | "description" | "created" | "roomType"> {
  // ids
  bloomLamps: IProduct[];
  vegetationLamps: IProduct[];
  substrates: IProduct[];
  plants: IProduct[];
  wateringType: EWateringType;
  // posterId: string;
}

export interface ICreateDiaryDto
  extends Omit<ICreateDiaryForm, "bloomLamps" | "vegetationLamps" | "substrates" | "plants"> {
  bloomLamps: string[];
  vegetationLamps: string[];
  substrates: string[];
  plants: string[];
}

export interface ICreateDiaryResponseDto extends StrapiGraphQLResponse<IDiaryDto, "createDiary"> {}

export interface IReadDiaryDto {
  diaryId?: string;
}
export interface IUpdateDiaryDto extends ICreateDiaryDto {
  // diary: IDiary;
}

export interface IDeleteDiarytDto extends IReadDiaryDto {}
export interface IExportDiaryDto extends IReadDiaryDto {}
export interface IDiaryForm extends Omit<IDiary, "id"> {}
