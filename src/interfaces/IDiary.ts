import type { TGraphQLCollectionResponse, IGraphQLResponse, IPagination } from "./IApi";
import type { IProduct, IProductDto } from "./IProduct";
import type { IMediaSrc } from "./IStrapiApi";
import type { ERoomType, EWateringType } from "@/core/enums";

export interface IDiary {
  id: string;
  title: string;
  createdAt: string;
  startedAt: string;
  description: string;
  poster: IMediaSrc;
  plants: IProduct[];
  // tents: IProduct[];
  vegetationLamps: IProduct[];
  bloomLamps: IProduct[];
  // ventilationFans: IProduct[];
  // airConditioners: IProduct[];
  // airFilters: IProduct[];
  wateringType: EWateringType;
  substrates: IProduct[];
  roomType: ERoomType;

  // notes: INote[];
  // photos: IPhoto[];
}

export interface IDiaryPreview
  extends Pick<IDiary, "id" | "title" | "createdAt" | "description" | "poster"> {
  plants: IProduct[];
}

export interface IDiaryPage extends IDiary {
  nutrients: IProduct[];
}

export interface ICreateDiaryForm extends Partial<Omit<IDiary, "id" | "createdAt" | "poster">> {
  title?: string;
  description?: string;
  roomType?: ERoomType;
  bloomLamps?: IProduct[];
  vegetationLamps?: IProduct[];
  substrates?: IProduct[];
  plants?: IProduct[];
  wateringType?: EWateringType;
  startedAt?: string;
}

// DTOs

export interface IDiaryDto
  extends Omit<IDiary, "id" | "bloomLamps" | "vegetationLamps" | "plants" | "substrates"> {
  documentId: string;
  bloomLamps: IProductDto[];
  vegetationLamps: IProductDto[];
  plants: IProductDto[];
  substrates: IProductDto[];
}

export interface IDiaryPreviewDto extends Omit<IDiaryPreview, "id" | "plants"> {
  plants: IProductDto[];
  documentId: string;
}

export type TGetDiariesPreviewsResponseDto = TGraphQLCollectionResponse<
  IDiaryPreviewDto,
  "diaries"
>;

export interface IGetDiariesPreviewsResponse {
  diaries: IDiaryPreview[];
  pagination: IPagination;
}

export interface ICreateDiaryDto
  extends Omit<ICreateDiaryForm, "bloomLamps" | "vegetationLamps" | "substrates" | "plants"> {
  bloomLamps: string[];
  vegetationLamps: string[];
  substrates: string[];
  plants: string[];
  user?: string;
}

export interface ICreateDiaryRequestDto {
  diaryForm: ICreateDiaryForm;
  userId?: string;
}

export type TCreateDiaryResponseDto = IGraphQLResponse<IDiaryDto, "createDiary">;

export interface IReadDiaryRequestDto {
  diaryId?: string;
}
export type TReadDiaryResponseDto = IGraphQLResponse<IDiaryDto, "diary">;
export interface IUpdateDiaryRequestDto extends ICreateDiaryDto {
  documentId: string;
}
export type TUpdateDiaryResponseDto = IGraphQLResponse<IDiaryDto, "updateDiary">;
export interface IDeleteDiaryRequestDto {
  diaryId: string;
}
