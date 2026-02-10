import type {
  TPaginationParams,
  TGraphQLCollectionResponse,
  IPagination,
  IGraphQLResponse,
} from "../IApi";
import type { IFileDto } from "../IFileDto";
import type { IPhoto, IPhotoDto } from "../IPhoto";
import type { ITag } from "../ITag";
import type { ITemperatureRecord } from "../Records";
import type { EPeriod, ETemperatureUnit, ETrainingType } from "@/core/enums";
import type { IWateringItem, IWateringItemDto } from "./IWatering";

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
  photos?: IPhotoDto[];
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

// Note - Create
export interface ICreateNoteRequestDto {
  plantId: string;
  noteForm: INoteForm;
}
export type TCreateNoteResponseDto = IGraphQLResponse<{ documentId: string }, "createNote">;

// Note - Read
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

// Note - Update
export interface IUpdateNoteRequestDto {
  plantId: string;
  noteId: string;
  noteForm: INoteForm;
}

// Note - Delete
export interface IDeleteNoteDto {
  plantId: string;
  noteId: string;
}
