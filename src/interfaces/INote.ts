import type {
  TPaginationParams,
  TGraphQLCollectionResponse,
  IPagination,
  IGraphQLResponse,
} from "./IApi";
import type { IFileDto } from "./IFileDto";
import type { INutrientItem, INutrientItemDto } from "./INutrient";
import type { IPhoto, IPhotoData } from "./IPhoto";
import type { ITag } from "./ITag";
import type { TTdsRecord, ITemperatureRecord, IVolumeRecord, TPhRecord } from "./Records";
import type { EPeriod, ETemperatureUnit, ETrainingType } from "@/core/enums";

export interface ISolution {
  ph?: TPhRecord;
  tds?: TTdsRecord;
  volume?: IVolumeRecord;
}

export interface IWateringItem {
  id: string;
  createdAt: string;
  // ex: 00:00 AM
  createdTime: string;
  nutrients: INutrientItem[];
  solution: ISolution;
  drainage: ISolution;
}

export interface IWateringItemDto extends Omit<IWateringItem, "nutrients"> {
  nutrients: INutrientItemDto[];
}

export interface INote {
  id: string;
  plant: {
    id: string;
  };
  title: string;
  createdAt: string;
  description: string;
  poster?: IFileDto;
  photos?: IPhoto[];
  dayOrder: number;
  period: EPeriod;
  weekOrder: number;
  dayDate?: string;

  height?: number;
  humidity?: number;
  temperature?: ITemperatureRecord;
  lightSchedule?: number;
  techniques?: ETrainingType[];
  watering: IWateringItem[];
  tags: ITag[];
}

export interface INoteDto extends Omit<INote, "id" | "photos" | "plant" | "watering"> {
  plant: {
    documentId: string;
  };
  documentId: string;
  watering: IWateringItemDto[];
}

export type TNotePreview = Pick<
  INote,
  "id" | "dayOrder" | "period" | "weekOrder" | "title" | "humidity"
>;

export interface INotePreviewDto extends Omit<TNotePreview, "id"> {
  documentId: string;
  plant: {
    documentId: string;
  };
}

export interface INoteForm extends Partial<
  Omit<
    INote,
    | "id"
    | "photos"
    | "dayOrder"
    | "weekOrder"
    | "height"
    | "humidity"
    | "lightSchedule"
    | "temperature"
  >
> {
  createdAt?: string;
  dayOrder?: string;
  weekOrder?: string;
  dayDate?: string;
  height?: string;
  humidity?: string;
  lightSchedule?: string;
  temperature?: {
    value: string;
    unit?: ETemperatureUnit;
  };
  // Extended fields
  // smell?: string;
  // solutionTemp?: string;
  // substrateTemp?: string;
  // co2?: string;

  photos?: IPhoto[];
}
export interface INoteFormWithReadyPhotos extends Omit<INoteForm, "photos"> {
  photos?: IPhotoData[];
}

export interface ICreateNoteRequestDto {
  plantId: string;
  noteForm: INoteForm;
}

export type TCreateNoteResponseDto = IGraphQLResponse<{ documentId: string }, "createNote">;

export interface IUpdateNoteRequestDto {
  plantId: string;
  noteId: string;
  noteForm: INoteForm;
}

export type TUpdateNoteResponseDto = IGraphQLResponse<INoteDto, "updateNote">;

export interface IDeleteNoteDto {
  noteId: string;
}

export interface IGetNotesRequestDto {
  plantId: string;
  pagination: TPaginationParams;
}

export type TGetNotesResponseDto = TGraphQLCollectionResponse<INoteDto, "notes">;
export interface IGetNotesResponse {
  notes: INote[];
  pagination: IPagination;
}

export interface IGetLastNoteRequestDto {
  plantId: string;
  currentNoteId?: string;
}

export type TGetLastNoteResponseDto = TGraphQLCollectionResponse<INoteDto, "notes">;
export interface IGetLastNoteResponse {
  lastNote: INote | undefined;
}
