import { cleanUpObject, omit } from "../index";

import type { IBrandDto } from "@/interfaces/IBrand";

import type {
  ICreateDiaryDto,
  ICreateDiaryForm,
  IDiary,
  IDiaryDto,
  ILocation,
  ILocationDto,
  IProduct,
  IProductDto,
} from "@/interfaces";

/**
 * Маппинг бренда из DTO в доменную модель
 */
export const mapBrandDtoToBrand = (brandDto: IBrandDto) => ({
  ...omit(brandDto, "documentId"),
  id: brandDto.documentId,
});

/**
 * Маппинг продукта из DTO в доменную модель
 */
export const mapProductDtoToProduct = (productDto: IProductDto): IProduct => ({
  ...omit(productDto, "documentId"),
  id: productDto.documentId,
  brand: mapBrandDtoToBrand(productDto.brand),
});

/**
 * Маппинг дневника из DTO в доменную модель
 */
export const mapDiaryDtoToDiary = (diaryDto: IDiaryDto): IDiary => {
  const mapLocationDtoToLocation = (locationDto: ILocationDto): ILocation => ({
    ...omit(locationDto, "documentId"),
    id: locationDto.documentId,
  });

  return {
    ...omit(diaryDto, ["documentId", "locations"]),
    id: diaryDto.documentId,
    locations: diaryDto.locations?.map(mapLocationDtoToLocation) ?? [],
    // substrates: diaryDto.substrates?.map(mapProductDtoToProduct) ?? [],
  };
};

/**
 * Маппинг формы дневника в DTO для отправки на сервер
 */
export const mapDiaryFormToDto = (diaryForm: ICreateDiaryForm): ICreateDiaryDto => {
  const baseDto = cleanUpObject(omit(diaryForm, ["locations"]));

  return {
    ...baseDto,
    locations: diaryForm.locations?.map(l => l.id).filter((id): id is string => !!id) ?? [],
  };
};
