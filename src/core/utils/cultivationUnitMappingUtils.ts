import type {
  MstCreateCultivationUnitInput,
  MstCultivationUnitDetailFields,
  MstUpdateCultivationUnitInput,
} from "@growing/mst-models";

import type {
  ICultivationUnit,
  ICultivationUnitDetail,
  TLocationSpecsBlock,
} from "@/interfaces";
import type { ELocationStatus, ELocationSubType, ELocationType } from "@/interfaces/Locations/LocationEnums";

import {
  mapFormSpecsToNestSpecBlocks,
  mapNestSpecBlocksToLegacySpecs,
} from "./locationMappingUtils";

export function mapMstCultivationUnitToICultivationUnit(
  raw: MstCultivationUnitDetailFields,
): ICultivationUnit {
  return {
    id: raw.id,
    name: raw.name,
    status: raw.status as ELocationStatus,
    primaryLocationId: raw.primaryLocationId,
    primaryLocationName: raw.primaryLocation?.name,
    type: (raw.type ?? undefined) as ELocationType | undefined,
    environment: (raw.subType ?? undefined) as ELocationSubType | undefined,
    capacity: raw.capacity ?? undefined,
    occupied_slots: raw.occupiedSlots ?? undefined,
    specs: mapNestSpecBlocksToLegacySpecs(raw.specBlocks as never),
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
  };
}

export function mapCultivationUnitFormToMstCreateInput(values: {
  name: string;
  primaryLocationId: string;
  status: ELocationStatus;
  locationType?: ELocationType;
  environment?: ELocationSubType;
  capacity?: number;
  occupiedSlots?: number;
  specs?: TLocationSpecsBlock[];
}): MstCreateCultivationUnitInput {
  const specBlocks = mapFormSpecsToNestSpecBlocks(values.specs);

  return {
    name: values.name,
    primaryLocationId: values.primaryLocationId,
    status: values.status,
    type: values.locationType ?? undefined,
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
    .map(unit => ({
      id: unit.id,
      name: unit.name,
      status: "active" as ELocationStatus,
      primaryLocationId: "",
      type: (unit.type ?? undefined) as ELocationType | undefined,
      environment: (unit.subType ?? undefined) as ELocationSubType | undefined,
      capacity: unit.capacity ?? undefined,
      occupied_slots: unit.occupiedSlots ?? undefined,
    }));
}
