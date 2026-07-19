/**
 * FE-API-REW-1c — read/write adapter: unified Location ↔ legacy ICultivationUnit.
 * UI продолжает использовать ICultivationUnit; источник данных — Location API.
 */
import { LOCATION_SUB_TYPE_TO_ENVIRONMENT_VARIANT_KEY } from "@growing/contracts";
import type { MstCreateLocationInput, MstUpdateLocationInput } from "@growing/mst-models";
import type { LocationModelType } from "@growing/mst-models";

import type {
  ICultivationUnit,
  ICultivationUnitDetail,
  ICultivationUnitProductSummary,
  ICultivationUnitTaxonomyTag,
  TLocationSpecsBlock,
} from "@/interfaces";
import type { ILocation, ILocationDetail, ILocationSpecsEnclosure } from "@/interfaces/Locations/ILocation";
import type { ELocationStatus, ELocationSubType, ELocationType } from "@/interfaces/Locations/LocationEnums";

import { getEnvironmentLabel } from "@/core/constants/locationDisplayLabels";

import { inferLocationTypeFromEnvironment } from "./cultivationUnitMappingUtils";
import {
  mapFormSpecsToNestSpecBlocks,
  mapLocationModelToILocation,
  mapLocationModelToILocationDetail,
} from "./locationMappingUtils";
import { findDynamicZoneBlock } from "./type-guards/dynamicZone";

/** Канон: list/detail «окружений» читаем из Location (sunset CU queries). */
export const CULTIVATION_UNIT_READS_FROM_LOCATION = true;

export type CultivationUnitDataSource = "location" | "legacy-cultivation-unit";

function enclosureProductFromSpecs(
  specs: TLocationSpecsBlock[] | undefined,
): ICultivationUnitProductSummary | undefined {
  const enclosureBlock = findDynamicZoneBlock<ILocationSpecsEnclosure>(
    specs,
    "ComponentLocationSpecsEnclosure",
  );
  if (!enclosureBlock?.product || typeof enclosureBlock.product !== "object") {
    return undefined;
  }
  return {
    id: enclosureBlock.product.documentId,
    name: enclosureBlock.product.name ?? "Продукт",
  };
}

function collectTaxonomyTagsFromLocation(
  environment?: ELocationSubType,
): ICultivationUnitTaxonomyTag[] | undefined {
  if (!environment) return undefined;

  const envKey = (LOCATION_SUB_TYPE_TO_ENVIRONMENT_VARIANT_KEY as Partial<
    Record<string, string>
  >)[environment];
  const envLabel = getEnvironmentLabel(environment);
  if (!envKey || !envLabel) return undefined;

  return [
    {
      id: `env:${envKey}`,
      key: envKey,
      label: envLabel,
      namespace: "ENVIRONMENT_TYPE",
    },
  ];
}

export function mapILocationToICultivationUnit(location: ILocation): ICultivationUnit {
  const environment = location.environment;
  const specs = location.specs;
  const enclosureProduct = enclosureProductFromSpecs(
    Array.isArray(specs) ? specs : undefined,
  );

  return {
    id: location.id,
    name: location.name,
    status: location.status,
    primaryLocationId: location.id,
    primaryLocationName: location.name,
    type:
      location.type ??
      inferLocationTypeFromEnvironment(environment) ??
      (location.environmentGroupSlug as ELocationType | undefined),
    environment,
    capacity: location.capacity,
    occupied_slots: location.occupiedCount ?? location.occupied_slots,
    specs,
    coverPhoto: null,
    enclosureProduct,
    taxonomyTags: collectTaxonomyTagsFromLocation(environment),
  };
}

export function mapILocationDetailToICultivationUnitDetail(
  location: ILocationDetail,
): ICultivationUnitDetail {
  return {
    ...mapILocationToICultivationUnit(location),
    plantsInUnit: location.plantsInLocation,
    diariesInUnit: location.diariesInLocation,
    placementLocations: [{ id: location.id, name: location.name, role: "primary" }],
  };
}

export function mapLocationModelToICultivationUnit(model: LocationModelType): ICultivationUnit {
  return mapILocationToICultivationUnit(mapLocationModelToILocation(model));
}

export function mapLocationModelToICultivationUnitDetail(
  model: LocationModelType,
): ICultivationUnitDetail {
  return mapILocationDetailToICultivationUnitDetail(mapLocationModelToILocationDetail(model));
}

export function mapCultivationUnitFormToLocationCreateInput(values: {
  name: string;
  status: ELocationStatus;
  locationType?: ELocationType;
  environment?: ELocationSubType;
  capacity?: number;
  occupiedSlots?: number;
  specs?: TLocationSpecsBlock[];
}): MstCreateLocationInput {
  const specBlocks = mapFormSpecsToNestSpecBlocks(values.specs);

  return {
    name: values.name,
    status: values.status,
    type: values.locationType ?? undefined,
    subType: values.environment ?? undefined,
    capacity: values.capacity ?? undefined,
    occupiedSlots: values.occupiedSlots ?? undefined,
    ...(specBlocks.length > 0 ? { specBlocks } : {}),
  };
}

export function mapCultivationUnitFormToLocationUpdateInput(values: {
  name: string;
  status: ELocationStatus;
  locationType?: ELocationType;
  environment?: ELocationSubType;
  capacity?: number;
  occupiedSlots?: number;
  specs?: TLocationSpecsBlock[];
}): MstUpdateLocationInput {
  const specBlocks = mapFormSpecsToNestSpecBlocks(values.specs);

  return {
    name: values.name,
    status: values.status,
    type: values.locationType ?? null,
    subType: values.environment ?? null,
    capacity: values.capacity ?? null,
    occupiedSlots: values.occupiedSlots ?? null,
    specBlocks,
  };
}
