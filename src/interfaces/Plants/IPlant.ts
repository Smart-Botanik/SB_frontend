import type { IGraphQLResponse, IPagination } from "../IApi";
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
  current_phase?: EPlantPhase;
  product?: IProduct;
}
export interface ITemporaryPlant extends Pick<IPlant, "product"> {
  _tempId: string;
}
export interface IPlantPreview extends Pick<IPlant, "id" | "title" | "product"> {}
export interface ICreatePlantForm extends Partial<Omit<IPlant, "id">> {
  title?: string;
  description?: string;
  startedAt?: string;
  potType?: EPotType;
  potSize?: number;
  period?: EPeriod;
  periodDays?: number;
  product?: IProduct;
}

// DTOs
export interface IPlantPreviewDto extends Omit<IPlantPreview, "id"> {
  documentId: string;
}
export interface IPlantDto extends Omit<IPlant, "id" | "product"> {
  documentId: string;
  product: IProductDto;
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

// Plant - Update
export interface IUpdatePlantRequestDto extends Omit<ICreatePlantForm, "product"> {
  diary?: string;
  product?: string;
  documentId: string;
}
export type TUpdatePlantResponseDto = IGraphQLResponse<IPlantDto, "updatePlant">;

// Plant - Delete
export interface IDeletePlantRequestDto {
  diaryId: string;
  plantId: string;
}
export type TDeletePlantResponseDto = IGraphQLResponse<{ documentId: string }, "deletePlant">;
