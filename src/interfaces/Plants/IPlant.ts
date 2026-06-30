import type { IGraphQLResponse } from "../IApi";
import type { IBatch, IBatchDto } from "../Batch/IBatch";
import type { ILocation } from "../Locations/ILocation";
import type { ISeat } from "../Locations/ISeat";
import type { IProduct, IProductDto } from "../IProduct";
import type { EPlantPeriod, EPotType } from "@/core/enums";
import type { EPlantPlacementStage } from "./PlantEnums";

export interface ICreatePlantForm {
  /** Nest `CreatePlantInput.name` */
  name?: string;
  /** @deprecated используйте `name` */
  title?: string;
  description?: string;
  product?: IProduct;
  current_location?: ILocation;
  light_cycle?: number;
  startedAt?: string;
  potType?: EPotType;
  potSize?: number;
  period?: EPlantPeriod;
  periodDays?: number;
  batch?: IBatch;
}

/** Временная сущность растения в форме дневника до сохранения на сервере. */
export interface ITemporaryPlant extends Partial<Omit<ICreatePlantForm, "product">> {
  product: IProduct;
  _tempId: string;
}

export interface IPlantPreview {
  id: string;
  title?: string;
  product?: IProduct;
  diaryId?: string;
  batchId?: string;
  batch?: IBatch;
  current?: Record<string, unknown>;
  /** @deprecated REW-06 — используйте `currentLocation` / placement fields */
  current_location?: Pick<ILocation, "id" | "name" | "status">;
  /** @deprecated REW-03 — используйте placementStage + currentLocationId */
  cultivationUnitId?: string;
  cultivationUnitNudgeDismissed?: boolean;
  placementStage?: EPlantPlacementStage;
  plannedLocationId?: string;
  currentSeatId?: string;
  /** Derived: Seat.location при seated, иначе plannedLocationId */
  currentLocationId?: string;
  plannedLocation?: Pick<ILocation, "id" | "name">;
  currentSeat?: Pick<ISeat, "id" | "label" | "locationId">;
  /** Каноническое отображение Location для Metrics/UI (без legacy current_location). */
  currentLocation?: Pick<ILocation, "id" | "name">;
  /** Дата «рождения» / посадки (если приходит с API). */
  birth_date?: string;
  startedAt?: string;
  createdAt?: string;
}

export interface IPlant extends IPlantPreview {
  createdAt?: string;
  description?: string;
  light_cycle?: number;
  startedAt?: string;
  potType?: EPotType;
  potSize?: number;
  period?: EPlantPeriod;
  periodDays?: number;
  /** Текущая фаза с бэкенда (fallback для UI при отсутствии событий). */
  current_phase?: string | null;
}

export interface IPlantPreviewDto {
  documentId: string;
  title?: string;
  product?: IProductDto;
  current_location?: { documentId: string; name: string };
  batch?: IBatchDto;
  current?: Record<string, unknown>;
}

export interface IPlantDto {
  documentId: string;
  title?: string;
  description?: string;
  product?: IProductDto;
  current_location?: { documentId: string; name: string };
  batch?: IBatchDto;
  startedAt?: string;
  potType?: EPotType;
  potSize?: number;
  period?: string;
  periodDays?: number;
  light_cycle?: number;
  current?: Record<string, unknown>;
  current_phase?: string | null;
  createdAt?: string;
}

export interface ICreatePlantRequestDto {
  diaryId: string;
  plantForm: ICreatePlantForm;
}

export interface IReadPlantRequestDto {
  plantId: string;
}

export interface IUpdatePlantRequestDto {
  documentId: string;
  title?: string;
  description?: string;
  product?: string | null;
  current_location?: string | null;
  startedAt?: string;
  potType?: EPotType;
  potSize?: number;
  period?: string;
  periodDays?: number;
  light_cycle?: number | null;
}

export interface IDeletePlantRequestDto {
  plantId: string;
  diaryId: string;
}

type TPlantIdPayload = { documentId: string };

export type TCreatePlantResponseDto = IGraphQLResponse<TPlantIdPayload, "createPlant">;
export type TUpdatePlantResponseDto = IGraphQLResponse<IPlantDto, "updatePlant">;
export type TDeletePlantResponseDto = IGraphQLResponse<TPlantIdPayload, "deletePlant">;
