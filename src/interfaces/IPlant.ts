import type { INote } from "./INote";
import type { IPhoto } from "./IPhoto";
import type { ITag } from "./ITag";

export interface IPlant {
  id: string;
  title: string;
  created: string;
  description: string;
  poster: string;

  tags: ITag[];
  notes: INote[];
  photos: IPhoto[];
}

export interface IPlantPreview
  extends Pick<IPlant, "id" | "created" | "title" | "description" | "tags"> {}

export interface IPlantCommonInfo extends Omit<IPlant, "notes"> {}

export interface ICreatePlantForm
  extends Pick<IPlant, "title" | "description" | "tags" | "created"> {}

export interface ICreatePlantDto extends ICreatePlantForm {}

export interface IReadPlantDto {
  plantId?: string;
}
export interface IUpdatePlantDto {
  plant: IPlant;
}

export interface IDeletePlantDto extends IReadPlantDto {}
export interface IExportPlantDto extends IReadPlantDto {}
export interface IPlantForm extends Omit<IPlant, "id"> {}
