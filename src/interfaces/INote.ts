import type { IPhoto, IPhotoData } from "./IPhoto";

import type { ENutrientUnit, EPlantPeriod, EVolumeUnit } from "@/enums";

import type { IProduct } from "./IProduct";
import type {
  ILengthRecord,
  ITdsRecord,
  ITemperatureRecord,
  IVolumeRecord,
} from "./Records";

interface INutrientItem extends IProduct {
  volume: number;
  nutrientUnit: ENutrientUnit;
  volumeUnit: EVolumeUnit;
}

export interface INote {
  id: string;
  title: string;
  created: string;
  description: string;
  week: number;
  height: ILengthRecord;
  lightSchedule: number;
  temp: ITemperatureRecord;
  pH: number;
  tds: ITdsRecord;
  humidity: number;
  smell: "0" | "1" | "2";
  solutionTemp: ITemperatureRecord;
  substrateTemp: ITemperatureRecord;
  nightAirTemp: ITemperatureRecord;
  potSize: IVolumeRecord;
  lampDistance: ILengthRecord;
  co2: number;
  volume: IVolumeRecord;
  period: EPlantPeriod;

  nutrients: INutrientItem[];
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
