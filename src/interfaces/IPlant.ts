import type { TGraphQLCollectionResponse, IGraphQLResponse, IPagination } from "./IApi";
import type { TPaginationParams } from "./IApi";
import type { IProduct, IProductDto } from "./IProduct";
import type { EPeriod, EPotType } from "@/core/enums";

export interface IPlant {
  id: string;
  title?: string;
  startedAt?: string;
  potType?: EPotType;
  potSize?: number;
  period?: EPeriod;
  periodDays?: number;
  product?: IProduct;
}

export interface ITemporaryPlant extends Pick<IPlant, "product"> {
  _tempId: string;
}

// DTOs
export interface IPlantDto extends Omit<IPlant, "id" | "product"> {
  documentId: string;
  product: IProductDto;
}

// Request/Response DTOs
export interface ICreatePlantForm extends Partial<Omit<IPlant, "id">> {
  title?: string;
  startedAt?: string;
  potType?: EPotType;
  potSize?: number;
  period?: EPeriod;
  periodDays?: number;
  product?: IProduct;
}

export interface ICreatePlantDto extends Omit<ICreatePlantForm, "product"> {
  diary?: string;
  product?: string;
}

export interface ICreatePlantRequestDto {
  plantForm: ICreatePlantForm;
  diaryId?: string;
}

export type TCreatePlantResponseDto = IGraphQLResponse<IPlantDto, "createPlant">;

export interface IReadPlantRequestDto {
  plantId?: string;
}

export type TReadPlantResponseDto = IGraphQLResponse<IPlantDto, "plant">;

export interface IUpdatePlantRequestDto extends ICreatePlantDto {
  documentId: string;
}

export type TUpdatePlantResponseDto = IGraphQLResponse<IPlantDto, "updatePlant">;

export interface IDeletePlantRequestDto {
  // diaryId - для инвалидации списка растений в diary
  diaryId: string;
  plantId: string;
}

export type TDeletePlantResponseDto = IGraphQLResponse<{ documentId: string }, "deletePlant">;

export interface IGetPlantsRequestDto {
  diaryId: string;
  pagination: TPaginationParams;
}

export type TGetPlantsResponseDto = TGraphQLCollectionResponse<IPlantDto, "plants">;

export interface IGetPlantsResponse {
  plants: IPlant[];
  pagination: IPagination;
}

// Deprecated - старый интерфейс
export interface IPlantPreview {
  id: string;
  name: string;
  breader: {
    title: string;
    avatar: string;
  };
}
