import { cleanUpObject } from "./cleanUpObject";
import { omit } from "./omit";

import type { IBrandDto } from "@/interfaces/IBrand";
import type { IProduct, IProductDto } from "@/interfaces/IProduct";

import type { PlantModelType } from "@growing/mst-models";

import type {
  IBatchDto,
  ICreatePlantForm,
  ICreatePlantRequestDto,
  IPlant,
  IPlantDto,
  IPlantPreview,
  IPlantPreviewDto,
} from "@/interfaces";
import type { EPlantPlacementStage } from "@/interfaces/Plants/PlantEnums";
import type { MstCreatePlantInput, MstUpdatePlantInput } from "@growing/mst-models";

export const mapBrandDtoToBrand = (brandDto: IBrandDto) => ({
  ...omit(brandDto, "documentId"),
  id: brandDto.documentId,
});

export const mapProductDtoToProduct = (productDto: IProductDto): IProduct => ({
  ...omit(productDto, "documentId"),
  id: productDto.documentId,
  brand: mapBrandDtoToBrand(productDto.brand),
});

const mapBatchDtoToBatch = (dto: IBatchDto) => ({
  ...omit(dto, "documentId"),
  id: dto.documentId,
});

const mapLocationRefToLocation = (dto: { documentId: string; name: string }) => ({
  id: dto.documentId,
  name: dto.name,
  status: "active" as const,
});

export const mapPlantDtoToPlant = (plantDto: IPlantDto): IPlant => {
  return cleanUpObject({
    ...omit(plantDto, ["documentId", "product", "current_location", "batch"]),
    id: plantDto.documentId,
    product: plantDto.product ? mapProductDtoToProduct(plantDto.product) : undefined,
    current_location: plantDto.current_location
      ? mapLocationRefToLocation(plantDto.current_location)
      : undefined,
    batch: plantDto.batch ? mapBatchDtoToBatch(plantDto.batch) : undefined,
  }) as IPlant;
};

export const mapPlantPreviewDtoToPlantPreview = (plantDto: IPlantPreviewDto): IPlantPreview => {
  return cleanUpObject({
    ...omit(plantDto, ["documentId", "product", "current_location", "batch"]),
    id: plantDto.documentId,
    product: plantDto.product,
    current_location: plantDto.current_location
      ? mapLocationRefToLocation(plantDto.current_location)
      : undefined,
    batch: plantDto.batch ? mapBatchDtoToBatch(plantDto.batch) : undefined,
  }) as IPlantPreview;
};

export const mapPlantFormToDto = (
  plantForm: ICreatePlantRequestDto["plantForm"],
  diaryId?: string
) => {
  return cleanUpObject({
    title: plantForm.title,
    description: plantForm.description,
    product: plantForm.product?.id,
    current_location: plantForm.current_location?.id,
    diary: diaryId,
    batch: plantForm.batch?.id,
    startedAt: plantForm.startedAt,
    potType: plantForm.potType,
    potSize: plantForm.potSize,
    period: plantForm.period,
    periodDays: plantForm.periodDays,
    light_cycle: plantForm.light_cycle,
  });
};

/** MST Plant model → preview для списков UI. */
export const mapPlantModelToPreview = (plant: PlantModelType): IPlantPreview => {
  const placementStage = (plant.placementStage as EPlantPlacementStage | undefined) ?? undefined;
  const plannedLocation = plant.plannedLocation
    ? { id: plant.plannedLocation.id, name: plant.plannedLocation.name ?? "" }
    : undefined;
  const currentSeat = plant.currentSeat
    ? {
        id: plant.currentSeat.id,
        label: plant.currentSeat.label ?? "",
        locationId: plant.currentSeat.locationId ?? "",
      }
    : undefined;

  const currentLocation =
    placementStage === "seated" && plant.location
      ? { id: plant.location.id, name: plant.location.name ?? "" }
      : plannedLocation ??
        (plant.location
          ? { id: plant.location.id, name: plant.location.name ?? "" }
          : undefined);

  return {
    id: plant.id,
    title: plant.name,
    diaryId: plant.diaryId ?? undefined,
    batchId: plant.groupId ?? undefined,
    batch: plant.group
      ? { id: plant.group.id, title: plant.group.name, code: undefined }
      : undefined,
    current: (plant.current as Record<string, unknown> | undefined) ?? undefined,
    current_location: plant.location
      ? { id: plant.location.id, name: plant.location.name ?? "", status: "active" }
      : undefined,
    cultivationUnitId: plant.cultivationUnitId ?? undefined,
    cultivationUnitNudgeDismissed: plant.cultivationUnitNudgeDismissed ?? false,
    placementStage,
    plannedLocationId: plant.plannedLocationId ?? undefined,
    currentSeatId: plant.currentSeatId ?? undefined,
    currentLocationId: plant.currentLocationId ?? undefined,
    plannedLocation,
    currentSeat,
    currentLocation,
    createdAt: plant.createdAt ? String(plant.createdAt) : undefined,
  };
};

/** MST Plant model → IPlant для diary-scoped страниц. */
export const mapPlantModelToIPlant = (plant: PlantModelType): IPlant => ({
  ...mapPlantModelToPreview(plant),
});

/** Форма создания → Nest CreatePlantInput. */
export const mapPlantFormToMstCreateInput = (
  plantForm: ICreatePlantForm,
  diaryId?: string,
): MstCreatePlantInput => {
  const name = (plantForm.name ?? plantForm.title)?.trim();
  if (!name) {
    throw new Error("Plant name is required");
  }

  return cleanUpObject({
    name,
    diaryId: diaryId || undefined,
    locationId: plantForm.current_location?.id,
    groupId: plantForm.batch?.id,
  }) as MstCreatePlantInput;
};

/** Форма редактирования → Nest UpdatePlantInput. */
export const mapPlantFormToMstUpdateInput = (
  plantForm: ICreatePlantForm,
  diaryId?: string,
): MstUpdatePlantInput =>
  cleanUpObject({
    name: (plantForm.name ?? plantForm.title)?.trim()
      ? (plantForm.name ?? plantForm.title)!.trim()
      : undefined,
    diaryId: diaryId || undefined,
    locationId: plantForm.current_location?.id ?? null,
  }) as MstUpdatePlantInput;
