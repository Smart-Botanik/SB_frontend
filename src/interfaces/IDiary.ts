import type { TGraphQLCollectionResponse, IGraphQLResponse, IPagination } from "./IApi";
import type { IPlant, IPlantDto, ITemporaryPlant } from "./IPlant";
import type { IProduct, IProductDto } from "./IProduct";
import type { IMediaSrc } from "./IStrapiApi";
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

  // notes: INote[];
  // photos: IPhoto[];
}

export interface IDiaryPreview
  extends Pick<IDiary, "id" | "title" | "createdAt" | "description" | "poster"> {
  plants: IPlant[];
}

export interface IDiaryPage extends IDiary {
  nutrients: IProduct[];
}

export interface ICreateDiaryForm
  extends Partial<Omit<IDiary, "id" | "createdAt" | "poster" | "plants">> {
  title?: string;
  description?: string;
  roomType?: ERoomType;
  bloomLamps?: IProduct[];
  vegetationLamps?: IProduct[];
  // substrates?: IProduct[];
  plants?: IPlant[] | ITemporaryPlant[]; // При создании дневника выбираются продукты, растения создаются позже
  wateringType?: EWateringType;
}

export interface ICreateDiaryFormDto
  extends Omit<ICreateDiaryForm, "bloomLamps" | "vegetationLamps" | "plants"> {
  bloomLamps: string[];
  vegetationLamps: string[];
  plants: string[];
}

// DTOs

export interface IDiaryDto
  extends Omit<IDiary, "id" | "bloomLamps" | "vegetationLamps" | "plants"> {
  documentId: string;
  bloomLamps: IProductDto[];
  vegetationLamps: IProductDto[];
  plants: IPlantDto[];
  // substrates: IProductDto[];
}

export interface IDiaryPreviewDto extends Omit<IDiaryPreview, "id" | "plants"> {
  plants: IPlantDto[];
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
  extends Omit<ICreateDiaryForm, "bloomLamps" | "vegetationLamps" | "plants"> {
  bloomLamps: string[];
  vegetationLamps: string[];
  // substrates: string[];
  plants: string[];
}

export interface ICreateDiaryRequestDto {
  diaryForm: ICreateDiaryForm;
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
