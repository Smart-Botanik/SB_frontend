import type { IPhoto, IPhotoData } from "./IPhoto";

import type { EPeriod, ETrainingType } from "@/enums";

import type {
  ILengthRecord,
  ITdsRecord,
  ITemperatureRecord,
  IVolumeRecord,
} from "./Records";
import type { INutrientItem } from "./INutrient";
import type { ITag } from "./ITag";
import type { IPagination } from "./IPagination";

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
  title: string;
  created: string;
  description: string;
  poster?: string;
  status: {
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
    watering: IWateringItem[];
    tags: ITag[];
    // volume?: IVolumeRecord;
  };

  // photos?: IPhoto[];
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

export interface IReadNotesDto {
  diaryId: string;
  pagination: IPagination;
}
