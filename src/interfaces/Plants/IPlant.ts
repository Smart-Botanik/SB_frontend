import type { IGraphQLResponse, IPagination } from "../IApi";
import type { ILocation } from "../Locations/ILocation";
import type { IProduct, IProductDto } from "../IProduct";
import type { EPeriod, EPotType } from "@/core/enums";
import type { EPlantPhase } from "../PlantEvents/IPlantEvent";

export interface IPlant {
  id: string;
  title?: string;
  description?: string;
  startedAt?: string;
  potType?: EPotType;
  potSize?: number;
  period?: EPeriod;
  periodDays?: number;
  light_cycle?: number;
  current_phase?: EPlantPhase;
  product?: IProduct;
  current_location?: ILocation;
}
export interface ITemporaryPlant extends Partial<Omit<IPlant, "id">> {
  _tempId: string;
}
export interface IPlantPreview extends Pick<
  IPlant,
  "id" | "title" | "product" | "current_location"
> {}
export interface ICreatePlantForm extends Partial<Omit<IPlant, "id">> {
  title?: string;
  description?: string;
  startedAt?: string;
  potType?: EPotType;
  potSize?: number;
  period?: EPeriod;
  periodDays?: number;
  product?: IProduct;
  current_location?: ILocation;
  light_cycle?: number;
}

// DTOs
export interface IPlantPreviewDto extends Omit<IPlantPreview, "id" | "current_location"> {
  documentId: string;
  current_location?: { documentId: string; name: string };
}
export interface IPlantDto extends Omit<IPlant, "id" | "product" | "current_location"> {
  documentId: string;
  product: IProductDto;
  current_location?: { documentId: string; name: string };
}

// Request/Response DTOs

// Plant / Create
export interface ICreatePlantRequestDto {
  plantForm: ICreatePlantForm;
  diaryId?: string;
}

export type TCreatePlantResponseDto = IGraphQLResponse<IPlantDto, "createPlant">;

// Plant - Read (findOne)
export interface IReadPlantRequestDto {
  plantId?: string;
}
export type TReadPlantResponseDto = IGraphQLResponse<IPlantDto, "plant">;

// Plant - Read (findMany)
export type TReadPlantsResponseDto = IGraphQLResponse<IPlantPreviewDto[], "plants">;

// Plant - Update
export interface IUpdatePlantRequestDto extends Omit<
  ICreatePlantForm,
  "product" | "current_location"
> {
  product?: string;
  current_location?: string;
  documentId: string;
}
export type TUpdatePlantResponseDto = IGraphQLResponse<IPlantDto, "updatePlant">;

// Plant - Delete
export interface IDeletePlantRequestDto {
  diaryId: string;
  plantId: string;
}
export type TDeletePlantResponseDto = IGraphQLResponse<{ documentId: string }, "deletePlant">;
