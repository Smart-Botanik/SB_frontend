import { cleanUpObject, omit } from "../index";

import type { IBrandDto } from "@/interfaces/IBrand";

import type {
  ICreateDiaryDto,
  ICreateDiaryForm,
  IDiary,
  IDiaryDto,
  IProduct,
  IProductDto,
  IPlant,
  IPlantDto,
} from "@/interfaces";
import { mapPlantDtoToPlant } from "@/core/utils/plantMappingUtils";
import { ERoomType } from "@/core/enums";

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
  return {
    ...omit(diaryDto, ["documentId", "bloomLamps", "vegetationLamps", "plants"]),
    id: diaryDto.documentId,
    bloomLamps: diaryDto.bloomLamps?.map(mapProductDtoToProduct) ?? [],
    vegetationLamps: diaryDto.vegetationLamps?.map(mapProductDtoToProduct) ?? [],
    plants: diaryDto.plants?.map(mapPlantDtoToPlant) ?? [],
    // substrates: diaryDto.substrates?.map(mapProductDtoToProduct) ?? [],
  };
};

/**
 * Маппинг формы дневника в DTO для отправки на сервер
 */
export const mapDiaryFormToDto = (diaryForm: ICreateDiaryForm): ICreateDiaryDto => {
  const withLamps =
    diaryForm.roomType === ERoomType.GREENHOUSE || diaryForm.roomType === ERoomType.INDOOR;
  const baseDto = cleanUpObject(omit(diaryForm, ["bloomLamps", "vegetationLamps", "plants"]));
  const { bloomLamps, vegetationLamps } = {
    bloomLamps: withLamps ? diaryForm.bloomLamps?.map(lamp => lamp.id) || [] : [],
    vegetationLamps: withLamps ? diaryForm.vegetationLamps?.map(lamp => lamp.id) || [] : [],
  };

  return {
    ...baseDto,
    bloomLamps,
    vegetationLamps,
    // plants не передаем при создании Diary, так как связь управляется со стороны Plant (mappedBy: "diary")
    // Plants будут созданы отдельно после создания Diary
    plants: [],
  };
};
