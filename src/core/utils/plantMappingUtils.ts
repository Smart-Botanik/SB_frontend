import { cleanUpObject } from "./cleanUpObject";
import { omit } from "./omit";

import type { IBrandDto } from "@/interfaces/IBrand";
import type { IProduct, IProductDto } from "@/interfaces/IProduct";
import type {
  ICreatePlantRequestDto,
  IPlant,
  IPlantDto,
  IPlantPreview,
  IPlantPreviewDto,
} from "@/interfaces";

export const mapBrandDtoToBrand = (brandDto: IBrandDto) => ({
  ...omit(brandDto, "documentId"),
  id: brandDto.documentId,
});

export const mapProductDtoToProduct = (productDto: IProductDto): IProduct => ({
  ...omit(productDto, "documentId"),
  id: productDto.documentId,
  brand: mapBrandDtoToBrand(productDto.brand),
});

const mapLocationRefToLocation = (dto: { documentId: string; name: string }) => ({
  id: dto.documentId,
  name: dto.name,
  status: "active" as const,
});

export const mapPlantDtoToPlant = (plantDto: IPlantDto): IPlant => {
  return cleanUpObject({
    ...omit(plantDto, ["documentId", "product", "location"]),
    id: plantDto.documentId,
    product: plantDto.product ? mapProductDtoToProduct(plantDto.product) : undefined,
    location: plantDto.location ? mapLocationRefToLocation(plantDto.location) : undefined,
  }) as IPlant;
};

export const mapPlantPreviewDtoToPlantPreview = (plantDto: IPlantPreviewDto): IPlantPreview => {
  return cleanUpObject({
    ...omit(plantDto, ["documentId", "product", "location"]),
    id: plantDto.documentId,
    product: plantDto.product,
    location: plantDto.location ? mapLocationRefToLocation(plantDto.location) : undefined,
  }) as IPlantPreview;
};

export const mapPlantFormToDto = (
  plantForm: ICreatePlantRequestDto["plantForm"],
  diaryId?: string
) => {
  return cleanUpObject({
    diary: diaryId,
    title: plantForm.title,
    description: plantForm.description,
    product: plantForm.product?.id,
    location: plantForm.location?.id,
    startedAt: plantForm.startedAt,
    potType: plantForm.potType,
    potSize: plantForm.potSize,
    period: plantForm.period,
    periodDays: plantForm.periodDays,
    light_cycle: plantForm.light_cycle,
  });
};
