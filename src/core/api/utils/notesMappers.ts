import type {
  IBrandDto,
  INote,
  INoteDto,
  INutrientItem,
  INutrientItemDto,
  IPhotoDto,
  IProduct,
  IProductDto,
} from "@/interfaces";
import type { IWateringItem, IWateringItemDto } from "@/interfaces/Notes/IWatering";

import { omit } from "@/core/utils";

export const mapBrandDtoToBrand = (brandDto: IBrandDto) => ({
  ...omit(brandDto, "documentId"),
  id: brandDto.documentId,
});

export const mapProductDtoToProduct = (productDto: IProductDto): IProduct => ({
  ...omit(productDto, "documentId"),
  id: productDto.documentId,
  brand: mapBrandDtoToBrand(productDto.brand),
});

export const mapNutrientDtoToNutrient = ({
  product,
  ...nutrientDto
}: INutrientItemDto): INutrientItem => {
  return {
    ...omit(nutrientDto, ["nutrient_amount"]),
    amount: nutrientDto.nutrient_amount,
    product: product ? mapProductDtoToProduct(product) : null,
  };
};

export const mapWateringDtoToWatering = (wateringDto: IWateringItemDto): IWateringItem => {
  return {
    ...omit(wateringDto, "nutrients"),
    nutrients: wateringDto.nutrients.map(mapNutrientDtoToNutrient),
  };
};

export const mapPhotoDtoToPhoto = (dto: IPhotoDto) => {
  return {
    uid: dto.documentId,
    name: dto.name,
    url: dto.url,
    documentId: dto.documentId,
    width: dto.width,
    height: dto.height,
    previewUrl: dto.formats?.thumbnail?.url ?? dto.url,
  };
};

export const mapNoteDtoToNote = (noteDto: INoteDto): INote => ({
  ...omit(noteDto, ["documentId", "plant", "watering", "photos"]),
  id: noteDto.documentId,
  plant: {
    ...omit(noteDto.plant, "documentId"),
    id: noteDto.plant.documentId,
  },
  watering: noteDto.watering.map(mapWateringDtoToWatering),
  photos: noteDto.photos?.map(mapPhotoDtoToPhoto) ?? [],
});
