import type { TGraphQLCollectionResponse, IGraphQLResponse, IPagination } from "../IApi";
import type {
  IPlant,
  IPlantDto,
  IPlantPreviewDto,
  IPlantPreview,
  ITemporaryPlant,
} from "../Plants/IPlant";
import type { IProduct, IProductDto } from "../IProduct";
import type { IMediaSrc } from "../IApi";
import type { ERoomType, EWateringType } from "@/core/enums";

export interface IDiary {
  id: string;
  title: string;
  createdAt: string;
  description: string;
  poster: IMediaSrc;
  plants: IPlant[];
  // tents: IProduct[];
  vegetationLamps: IProduct[];
  bloomLamps: IProduct[];
  // ventilationFans: IProduct[];
  // airConditioners: IProduct[];
  // airFilters: IProduct[];
  wateringType: EWateringType;
  // substrates: IProduct[];
  roomType: ERoomType;
}

export interface IDiaryPreview extends Pick<
  IDiary,
  "id" | "title" | "description" | "createdAt" | "poster"
> {
  plants: IPlantPreview[];
}

export interface ICreateDiaryForm extends Partial<
  Omit<IDiary, "id" | "createdAt" | "poster" | "plants">
> {
  title?: string;
  description?: string;
  roomType?: ERoomType;
  bloomLamps?: IProduct[];
  vegetationLamps?: IProduct[];
  // substrates?: IProduct[];
  plants?: IPlant[] | ITemporaryPlant[]; // При создании дневника выбираются продукты, растения создаются позже
  wateringType?: EWateringType;
}

// Diary - DTOs and requests
export interface IDiaryDto extends Omit<
  IDiary,
  "id" | "bloomLamps" | "vegetationLamps" | "plants"
> {
  documentId: string;
  bloomLamps: IProductDto[];
  vegetationLamps: IProductDto[];
  plants: IPlantDto[];
  // substrates: IProductDto[];
}

export interface IDiaryPreviewDto extends Omit<IDiaryPreview, "id" | "plants"> {
  plants: IPlantPreviewDto[];
  documentId: string;
}

// Diary - Create
export interface ICreateDiaryDto extends Omit<
  ICreateDiaryForm,
  "bloomLamps" | "vegetationLamps" | "plants"
> {
  bloomLamps: string[];
  vegetationLamps: string[];
  // substrates: string[];
  plants: string[];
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
