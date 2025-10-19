import type { IPagination, IGraphQLResponse, IPaginationMeta } from "./IApi";
import type { IFileDto } from "./IFileDto";
import type { INutrientItem } from "./INutrient";
import type { IPhoto, IPhotoData } from "./IPhoto";
import type { StrapiGraphQLResponse } from "./IStrapiApi";
import type { ITag } from "./ITag";
import type { ILengthRecord, ITdsRecord, ITemperatureRecord, IVolumeRecord } from "./Records";
import type { EPeriod, ETrainingType } from "@/enums";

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

export interface INoteDto extends Omit<INote, "id" | "photos"> {
  diary: {
    documentId: string;
  };
  documentId: string;
}

export interface INotePreview
  extends Pick<
    INote,
    "id" | "dayOrder" | "period" | "weekOrder" | "title" | "humidity" | "diaryId"
  > {}

export interface INotePreviewDto extends Omit<INotePreview, "id" | "diaryId"> {
  documentId: string;
  diary: {
    documentId: string;
  };
}

export interface INotePreviewTransformed extends Omit<INotePreviewDto, "documentId"> {
  id: string;
  diary: {
    id: string;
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

export interface ICreateNoteRequestDto extends Pick<ICreateNoteDto, "diaryId" | "noteForm"> {}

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
  pagination: IGraphQLPaginationArg;
}

export interface IGetNotesResponseDto {
  data: {
    notes: {
      data: INotePreviewDto[];
      meta: {
        pagination: IPaginationMeta;
      };
    };
  };
}
