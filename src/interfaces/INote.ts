import type { IPagination, TGraphQLCollectionResponse } from "./IApi";
import type { IFileDto } from "./IFileDto";
import type { INutrientItem } from "./INutrient";
import type { IPhoto, IPhotoData } from "./IPhoto";
import type { ITag } from "./ITag";
import type { ITdsRecord, ITemperatureRecord, IVolumeRecord } from "./Records";
import type { EPeriod } from "@/enums";

interface ISolution {
  pH?: number;
  tds?: ITdsRecord;
  volume?: IVolumeRecord;
}

export interface IWateringItem {
  id: string;
  nutrients: INutrientItem[];
  createdAt: string;
  solution: ISolution;
  drainage: ISolution;
}
export interface INote {
  id: string;
  diary: {
    id: string;
  };
  title: string;
  createdAt: string;
  description: string;
  poster?: IFileDto;
  dayOrder: number;
  period: EPeriod;
  weekOrder: number;

  // co2?: number;
  height?: number;
  humidity?: number;
  // lampDistance?: number;
  temp?: ITemperatureRecord;
  lightSchedule?: number;
  // nightAirTemp?: ITemperatureRecord;
  // pH?: number;
  // potSize?: IVolumeRecord;
  // smell?: "0" | "1" | "2";
  // solutionTemp?: ITemperatureRecord;
  // substrateTemp?: ITemperatureRecord;
  // tds?: ITdsRecord;
  // techniques?: ETrainingType[];

  // volume?: IVolumeRecord;
  watering: IWateringItem[];
  tags: ITag[];

  // photos?: IPhoto[];
}

export interface INoteDto extends Omit<INote, "id" | "photos" | "diary"> {
  diary: {
    documentId: string;
  };
  documentId: string;
}

export type TNotePreview = Pick<
  INote,
  "id" | "dayOrder" | "period" | "weekOrder" | "title" | "humidity"
>;

export interface INotePreviewDto extends Omit<TNotePreview, "id" | "diaryId"> {
  documentId: string;
  diary: {
    documentId: string;
  };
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

export type TCreateNoteRequestDto = Pick<ICreateNoteDto, "diaryId" | "noteForm">;

export interface ICreateNoteResponseDto {
  createNote: INoteDto;
}

export interface IUpdateNoteDto {
  diaryId: string;
  noteData: INote;
}

export interface IDeleteNoteDto {
  diaryId: string;
  noteId: string;
}

export interface IGetNotesRequestDto {
  diaryId: string;
  pagination: IPaginationParams;
}

export interface IGetNotesResponse {
  notes: INotePreview[];
  pagination: IPagination;
}

export type TGetNotesResponseDto = TGraphQLCollectionResponse<INoteDto, "notes">;
