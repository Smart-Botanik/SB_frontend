import { LOCATION_SUB_TYPE_TO_ENVIRONMENT_VARIANT_KEY } from "@growing/contracts";

import type {
  MstCreateCultivationUnitInput,
  MstCultivationUnitDetailFields,
  MstCultivationUnitProductSummaryFields,
  MstUpdateCultivationUnitInput,
} from "@growing/mst-models";

import type {
  ICultivationUnit,
  ICultivationUnitDetail,
  ICultivationUnitProductSummary,
  ICultivationUnitTaxonomyTag,
  TLocationSpecsBlock,
} from "@/interfaces";
import type { ELocationStatus, ELocationSubType, ELocationType } from "@/interfaces/Locations/LocationEnums";

import { getEnvironmentLabel } from "@/core/constants/locationDisplayLabels";

import {
  mapFormSpecsToNestSpecBlocks,
  mapNestSpecBlocksToLegacySpecs,
} from "./locationMappingUtils";
import { parseCultivationUnitCurrent } from "./cultivationUnitCurrentUtils";
import { findDynamicZoneBlock } from "./type-guards/dynamicZone";
import type { ILocationSpecsEnclosure } from "@/interfaces/Locations/ILocation";

export function inferLocationTypeFromEnvironment(
  environment?: ELocationSubType | string | null,
): ELocationType | undefined {
  if (!environment) return undefined;
  if (environment.startsWith("indoor_")) return "indoor";
  if (environment.startsWith("outdoor_")) return "outdoor";
  if (environment.startsWith("greenhouse_")) return "greenhouse";
  return undefined;
}

function mapProductSummary(
  product?: MstCultivationUnitProductSummaryFields | null,
): ICultivationUnitProductSummary | undefined {
  if (!product?.id || !product.name) {
    return undefined;
  }

  return {
    id: product.id,
    name: product.name,
    category: product.category ?? undefined,
    avatarUrl: product.avatar?.url,
    brand: product.brand
      ? {
          id: product.brand.id,
          name: product.brand.name,
          category: product.brand.category ?? undefined,
          avatarUrl: product.brand.avatar?.url,
        }
      : undefined,
    taxonomyTags:
      product.taxonomyTags?.map((tag: NonNullable<MstCultivationUnitProductSummaryFields["taxonomyTags"]>[number]) => ({
        id: tag.id,
        key: tag.key,
        label: tag.label,
        namespace: tag.namespace ?? undefined,
      })) ?? undefined,
  };
}

function collectTaxonomyTags(
  environment?: ELocationSubType,
  product?: ICultivationUnitProductSummary,
): ICultivationUnitTaxonomyTag[] | undefined {
  const tags: ICultivationUnitTaxonomyTag[] = [];
  const seen = new Set<string>();

  const pushTag = (tag: ICultivationUnitTaxonomyTag) => {
    if (seen.has(tag.id)) return;
    seen.add(tag.id);
    tags.push(tag);
  };

  if (environment) {
    const envKey = (LOCATION_SUB_TYPE_TO_ENVIRONMENT_VARIANT_KEY as Partial<
      Record<string, string>
    >)[environment];
    const envLabel = getEnvironmentLabel(environment);
    if (envKey && envLabel) {
      pushTag({
        id: `env:${envKey}`,
        key: envKey,
        label: envLabel,
        namespace: "ENVIRONMENT_TYPE",
      });
    }
  }

  for (const tag of product?.taxonomyTags ?? []) {
    pushTag(tag);
  }

  return tags.length ? tags : undefined;
}

/**
 * @deprecated FE-API-REW-1c — для read используйте locationCultivationUnitAdapter + Location API.
 */
export function mapMstCultivationUnitToICultivationUnit(
  raw: MstCultivationUnitDetailFields,
): ICultivationUnit {
  const environment = (raw.subType ?? undefined) as ELocationSubType | undefined;
  const specs = mapNestSpecBlocksToLegacySpecs(raw.specBlocks as never);
  const enclosureBlock = findDynamicZoneBlock<ILocationSpecsEnclosure>(
    specs,
    "ComponentLocationSpecsEnclosure",
  );
  const enclosureProductRaw = raw.specBlocks?.find(block => block.enclosure)?.enclosure?.product;
  const enclosureProduct =
    mapProductSummary(enclosureProductRaw) ??
    (enclosureBlock?.product && typeof enclosureBlock.product === "object"
      ? {
          id: enclosureBlock.product.documentId,
          name: enclosureBlock.product.name ?? "Продукт",
        }
      : undefined);
  const current = parseCultivationUnitCurrent(raw.current);

  return {
    id: raw.id,
    name: raw.name,
    status: raw.status as ELocationStatus,
    primaryLocationId: raw.primaryLocationId ?? undefined,
    primaryLocationName: raw.primaryLocation?.name,
    type:
      ((raw.type as ELocationType | null | undefined) ??
        inferLocationTypeFromEnvironment(environment)) ||
      undefined,
    environment,
    capacity: raw.capacity ?? undefined,
    occupied_slots: raw.occupiedSlots ?? undefined,
    specs,
    current,
    coverPhoto: current.media?.cover ?? null,
    enclosureProduct,
    taxonomyTags: collectTaxonomyTags(environment, enclosureProduct),
  };
}

export function mapMstCultivationUnitToDetail(
  raw: MstCultivationUnitDetailFields,
): ICultivationUnitDetail {
  return {
    ...mapMstCultivationUnitToICultivationUnit(raw),
    plantsInUnit: raw.plants?.map(p => ({ id: p.id, name: p.name })) ?? undefined,
    placementLocations:
      raw.placements?.map(p => ({
        id: p.location?.id ?? "",
        name: p.location?.name ?? "",
        role: p.role,
      })) ?? undefined,
    diariesInUnit:
      raw.diaries?.map(d => ({ id: d.id, title: d.title ?? undefined })) ?? undefined,
  };
}

export function mapCultivationUnitFormToMstCreateInput(values: {
  name: string;
  primaryLocationId?: string;
  status: ELocationStatus;
  locationType?: ELocationType;
  environment?: ELocationSubType;
  capacity?: number;
  occupiedSlots?: number;
  specs?: TLocationSpecsBlock[];
}): MstCreateCultivationUnitInput {
  const specBlocks = mapFormSpecsToNestSpecBlocks(values.specs);
  const primaryLocationId = values.primaryLocationId?.trim();
  const locationType = values.locationType ?? inferLocationTypeFromEnvironment(values.environment);

  return {
    name: values.name,
    ...(primaryLocationId ? { primaryLocationId } : {}),
    status: values.status,
    type: locationType ?? undefined,
    subType: values.environment ?? undefined,
    capacity: values.capacity ?? undefined,
    occupiedSlots: values.occupiedSlots ?? undefined,
    specBlocks: specBlocks.length ? specBlocks : undefined,
  };
}

export function mapCultivationUnitFormToMstUpdateInput(values: {
  name: string;
  status: ELocationStatus;
  locationType?: ELocationType;
  environment?: ELocationSubType;
  capacity?: number;
  occupiedSlots?: number;
  specs?: TLocationSpecsBlock[];
}): MstUpdateCultivationUnitInput {
  return {
    name: values.name,
    status: values.status,
    type: values.locationType ?? null,
    subType: values.environment ?? null,
    capacity: values.capacity ?? null,
    occupiedSlots: values.occupiedSlots ?? null,
    specBlocks: mapFormSpecsToNestSpecBlocks(values.specs),
  };
}

export function mapLocationDetailPlacementsToSummaries(
  placements:
    | Array<{
        id: string;
        role: string;
        cultivationUnit?: {
          id: string;
          name: string;
          type?: string | null;
          subType?: string | null;
          capacity?: number | null;
          occupiedSlots?: number | null;
        } | null;
      }>
    | null
    | undefined,
): ICultivationUnit[] {
  if (!placements?.length) return [];

  return placements
    .map(p => p.cultivationUnit)
    .filter((unit): unit is NonNullable<typeof unit> => unit != null)
    .map(unit => {
      const environment = (unit.subType ?? undefined) as ELocationSubType | undefined;

      return {
        id: unit.id,
        name: unit.name,
        status: "active" as ELocationStatus,
        primaryLocationId: "",
        type:
          ((unit.type as ELocationType | null | undefined) ??
            inferLocationTypeFromEnvironment(environment)) ||
          undefined,
        environment,
        capacity: unit.capacity ?? undefined,
        occupied_slots: unit.occupiedSlots ?? undefined,
      };
    });
}
