import type { TGraphQLCollectionResponse, IGraphQLResponse, IPagination } from "../IApi";
import type { IMediaSrc } from "../IApi";
import type { IPlant, ITemporaryPlant } from "../Plants/IPlant";
import type { IProduct } from "../IProduct";
import type { ILocation, ILocationDto } from "../Locations/ILocation";

export interface IDiary {
  id: string;
  title: string;
  createdAt: string;
  description: string;
  current?: Record<string, unknown> | null;
  poster: IMediaSrc;
  locations: ILocation[];
  substrates?: IProduct[];
  // ventilationFans: IProduct[];
  // airConditioners: IProduct[];
  // airFilters: IProduct[];
}

export interface IDiaryPreview extends Pick<
  IDiary,
  "id" | "title" | "description" | "createdAt" | "poster"
> {
  locations: ILocation[];
  current?: Record<string, unknown> | null;
  /** Число растений в дневнике (Nest `plants` в списке). */
  plantCount: number;
}

export interface ICreateDiaryForm extends Partial<
  Omit<IDiary, "id" | "createdAt" | "poster" | "locations">
> {
  title?: string;
  description?: string;
  substrates?: IProduct[];
  locations?: ILocation[];
  /** Растения при создании/редактировании дневника (в т.ч. несохранённые). */
  plants?: (IPlant | ITemporaryPlant)[];
}

// Diary - DTOs and requests
export interface IDiaryDto extends Omit<IDiary, "id" | "locations"> {
  documentId: string;
  locations: ILocationDto[];
  // substrates: IProductDto[];
}

export interface IDiaryPreviewDto {
  documentId: string;
  title: string;
  description: string;
  createdAt: string;
  poster: { url: string };
  locations: Array<{
    documentId: string;
    name: string;
  }>;
}

// Diary - Create
export interface ICreateDiaryDto extends Omit<ICreateDiaryForm, "locations"> {
  locations: string[];
}
export interface ICreateDiaryRequestDto {
  diaryForm: ICreateDiaryForm;
}
export type TCreateDiaryResponseDto = IGraphQLResponse<IDiaryDto, "createDiary">;

// Diary - Read
export type TGetDiariesPreviewsResponseDto = TGraphQLCollectionResponse<
  IDiaryPreviewDto,
  "diaries"
>;
export interface IGetDiariesPreviewsResponse {
  diaries: IDiaryPreview[];
  pagination: IPagination;
}

export interface IReadDiaryRequestDto {
  diaryId?: string;
}
export type TReadDiaryResponseDto = IGraphQLResponse<IDiaryDto, "diary">;

// Diary - Update
export interface IUpdateDiaryRequestDto extends ICreateDiaryDto {
  documentId: string;
}
export type TUpdateDiaryResponseDto = IGraphQLResponse<IDiaryDto, "updateDiary">;

// Diary - Delete
export interface IDeleteDiaryRequestDto {
  diaryId: string;
}
export type TDeleteDiaryResponseDto = IGraphQLResponse<IDiaryDto, "deleteDiary">;
