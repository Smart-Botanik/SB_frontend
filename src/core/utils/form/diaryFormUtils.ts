import { cleanUpObject, omit } from "../index";

import type {
  IBrand,
  IBrandDto,
  ICreateDiaryDto,
  ICreateDiaryForm,
  IDiary,
  IDiaryDto,
  IProduct,
  IProductDto,
} from "@/interfaces";

/**
 * Маппинг бренда из DTO в доменную модель
 */
export const mapBrandDtoToBrand = (brandDto: IBrandDto): IBrand => ({
  ...omit(brandDto, "documentId"),
  id: brandDto.documentId,
});

/**
 * Маппинг продукта из DTO в доменную модель
 */
export const mapProductDtoToProduct = (productDto: IProductDto): IProduct => ({
  ...omit(productDto, ["documentId", "brand"]),
  id: productDto.documentId,
  brand: mapBrandDtoToBrand(productDto.brand),
});

/**
 * Маппинг дневника из DTO в доменную модель
 */
export const mapDiaryDtoToDiary = (diaryDto: IDiaryDto): IDiary => {
  return {
    ...omit(diaryDto, ["documentId", "bloomLamps", "vegetationLamps", "plants", "substrates"]),
    id: diaryDto.documentId,
    bloomLamps: diaryDto.bloomLamps?.map(mapProductDtoToProduct) ?? [],
    vegetationLamps: diaryDto.vegetationLamps?.map(mapProductDtoToProduct) ?? [],
    plants: diaryDto.plants?.map(mapProductDtoToProduct) ?? [],
    substrates: diaryDto.substrates?.map(mapProductDtoToProduct) ?? [],
  };
};

/**
 * Маппинг формы дневника в DTO для отправки на сервер
 */
export const mapDiaryFormToDto = (diaryForm: ICreateDiaryForm, userId?: string): ICreateDiaryDto => {
  const baseDto = cleanUpObject(
    omit(diaryForm, ["bloomLamps", "vegetationLamps", "substrates", "plants"])
  );

  return {
    ...baseDto,
    bloomLamps: diaryForm.bloomLamps?.map(lamp => lamp.id) || [],
    vegetationLamps: diaryForm.vegetationLamps?.map(lamp => lamp.id) || [],
    plants: diaryForm.plants?.map(plant => plant.id) || [],
    substrates: diaryForm.substrates?.map(substrate => substrate.id) || [],
    ...(userId && { user: userId }),
  };
};


