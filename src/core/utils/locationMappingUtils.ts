import type { LocationModelType, MstCreateLocationInput, MstUpdateLocationInput } from "@growing/mst-models";

import type { EWateringType } from "@/core/enums";
import type {
  IEquipmentAirFilter,
  IEquipmentLamp,
  IEquipmentVentilationFan,
  ILocation,
  ILocationDetail,
  ILocationDimensions,
  ILocationLayoutMeta,
  ILocationSpecsArea,
  ILocationSpecsAirFilter,
  ILocationSpecsEnclosure,
  ILocationSpecsLighting,
  ILocationSpecsSpace,
  ILocationSpecsVentilation,
  ISeat,
  ISeatPosition,
  TLocationSpecsBlock,
} from "@/interfaces";
import type {
  ELocationStatus,
  ELocationSubType,
  ELocationType,
  ESeatLayoutMode,
} from "@/interfaces/Locations/LocationEnums";

/** Вход мутаций Nest (фрагмент для RTK). */
export type TNestSpecBlockInput = {
  position: number;
  kind: "lighting" | "enclosure" | "space" | "area" | "air_filter" | "ventilation";
  lighting?: {
    vegetationLamps?: unknown;
    bloomLamps?: unknown;
  };
  enclosure?: {
    productId?: string | null;
    width?: number | null;
    height?: number | null;
    depth?: number | null;
  };
  space?: {
    width?: number | null;
    height?: number | null;
    depth?: number | null;
  };
  area?: {
    width?: number | null;
    depth?: number | null;
  };
  airFilter?: {
    filters?: unknown;
  };
  ventilation?: {
    fans?: unknown;
  };
};

/** Ответ Nest GraphQL для Location (список). */
export interface INestLocationGql {
  id: string;
  name: string;
  status: string;
  environmentTagId?: string | null;
  environmentGroupSlug?: string | null;
  dimensions?: ILocationDimensions | null;
  seatLayoutMode?: ESeatLayoutMode | string | null;
  layoutMeta?: ILocationLayoutMeta | null;
  occupiedCount?: number | null;
  taxonomyTagIds?: string[] | null;
  /** @deprecated removed from Location API (BK-REW-01-3); optional on input bridge only */
  type?: string | null;
  subType?: string | null;
  wateringType?: string | null;
  description?: string | null;
  capacity?: number | null;
  occupiedSlots?: number | null;
}

export interface INestSpecBlockGql {
  id: string;
  position: number;
  kind: string;
  lighting?: {
    vegetationLamps?: unknown;
    bloomLamps?: unknown;
  } | null;
  enclosure?: {
    product?: { id: string; name?: string | null } | null;
    width?: number | null;
    height?: number | null;
    depth?: number | null;
  } | null;
  space?: {
    width?: number | null;
    height?: number | null;
    depth?: number | null;
  } | null;
  area?: {
    width?: number | null;
    depth?: number | null;
  } | null;
  airFilter?: {
    filters?: unknown;
  } | null;
  ventilation?: {
    fans?: unknown;
  } | null;
}

export interface INestSeatGql {
  id: string;
  locationId: string;
  label: string;
  width?: number | null;
  depth?: number | null;
  height?: number | null;
  position?: ISeatPosition | null;
  taxonomyTagIds?: string[] | null;
  status: string;
  plantId?: string | null;
}

export interface INestLocationDetailGql extends INestLocationGql {
  specBlocks?: INestSpecBlockGql[] | null;
  plants?: { id: string; name: string }[] | null;
  diaries?: { id: string; title?: string | null }[] | null;
  seats?: INestSeatGql[] | null;
  cultivationUnitPlacements?: Array<{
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
  }> | null;
}

function asLampArray(v: unknown): IEquipmentLamp[] | undefined {
  if (v == null) return undefined;
  if (Array.isArray(v)) return v as IEquipmentLamp[];
  return undefined;
}

function asEquipmentArray<T>(v: unknown): T[] | undefined {
  if (v == null) return undefined;
  if (Array.isArray(v)) return v as T[];
  return undefined;
}

function enclosureProductId(
  product: ILocationSpecsEnclosure["product"],
): string | undefined {
  if (!product) return undefined;
  if (typeof product === "string") {
    const trimmed = product.trim();
    return trimmed || undefined;
  }
  const id = product.documentId?.trim();
  return id || undefined;
}

function parseDimensions(raw: unknown): ILocationDimensions | undefined {
  if (!raw || typeof raw !== "object") return undefined;
  const d = raw as Record<string, unknown>;
  const out: ILocationDimensions = {};
  if (typeof d.width === "number") out.width = d.width;
  if (typeof d.depth === "number") out.depth = d.depth;
  if (typeof d.height === "number") out.height = d.height;
  if (typeof d.unit === "string") out.unit = d.unit;
  return Object.keys(out).length ? out : undefined;
}

function parseLayoutMeta(raw: unknown): ILocationLayoutMeta | undefined {
  if (!raw || typeof raw !== "object") return undefined;
  const m = raw as Record<string, unknown>;
  const out: ILocationLayoutMeta = {};
  if (typeof m.gridCols === "number") out.gridCols = m.gridCols;
  if (typeof m.gridRows === "number") out.gridRows = m.gridRows;
  if (typeof m.cellWidthCm === "number") out.cellWidthCm = m.cellWidthCm;
  if (typeof m.cellDepthCm === "number") out.cellDepthCm = m.cellDepthCm;
  return Object.keys(out).length ? out : undefined;
}

function resolveLegacyType(raw: INestLocationGql): ELocationType | undefined {
  if (raw.type) return raw.type as ELocationType;
  const slug = raw.environmentGroupSlug?.trim();
  if (slug === "indoor" || slug === "outdoor" || slug === "greenhouse") {
    return slug;
  }
  return undefined;
}

function resolveOccupiedSlots(raw: INestLocationGql): number | undefined {
  if (raw.occupiedSlots != null) return raw.occupiedSlots;
  if (raw.occupiedCount != null) return raw.occupiedCount;
  return undefined;
}

export function mapNestSpecBlocksToLegacySpecs(
  blocks: INestSpecBlockGql[] | null | undefined,
): TLocationSpecsBlock[] | undefined {
  if (!blocks?.length) return undefined;
  const sorted = [...blocks].sort((a, b) => a.position - b.position);
  const out: TLocationSpecsBlock[] = [];

  for (const b of sorted) {
    switch (b.kind) {
      case "lighting":
        if (b.lighting) {
          out.push({
            __typename: "ComponentLocationSpecsLighting",
            vegetation_lamps: asLampArray(b.lighting.vegetationLamps),
            bloom_lamps: asLampArray(b.lighting.bloomLamps),
          } satisfies ILocationSpecsLighting);
        }
        break;
      case "enclosure":
        if (b.enclosure) {
          const p = b.enclosure.product;
          out.push({
            __typename: "ComponentLocationSpecsEnclosure",
            product: p ? { documentId: p.id, name: p.name ?? undefined } : undefined,
            width: b.enclosure.width ?? undefined,
            height: b.enclosure.height ?? undefined,
            depth: b.enclosure.depth ?? undefined,
          } satisfies ILocationSpecsEnclosure);
        }
        break;
      case "space":
        if (b.space) {
          out.push({
            __typename: "ComponentLocationSpecsSpace",
            width: b.space.width ?? undefined,
            height: b.space.height ?? undefined,
            depth: b.space.depth ?? undefined,
          } satisfies ILocationSpecsSpace);
        }
        break;
      case "area":
        if (b.area) {
          out.push({
            __typename: "ComponentLocationSpecsArea",
            width: b.area.width ?? undefined,
            depth: b.area.depth ?? undefined,
          } satisfies ILocationSpecsArea);
        }
        break;
      case "air_filter":
        if (b.airFilter) {
          out.push({
            __typename: "ComponentLocationSpecsAirFilter",
            filters: asEquipmentArray<IEquipmentAirFilter>(b.airFilter.filters),
          } satisfies ILocationSpecsAirFilter);
        }
        break;
      case "ventilation":
        if (b.ventilation) {
          out.push({
            __typename: "ComponentLocationSpecsVentilation",
            fans: asEquipmentArray<IEquipmentVentilationFan>(b.ventilation.fans),
          } satisfies ILocationSpecsVentilation);
        }
        break;
      default:
        break;
    }
  }

  return out.length ? out : undefined;
}

function mapNestSeatToISeat(raw: INestSeatGql): ISeat {
  return {
    id: raw.id,
    locationId: raw.locationId,
    label: raw.label,
    width: raw.width ?? undefined,
    depth: raw.depth ?? undefined,
    height: raw.height ?? undefined,
    position: raw.position ?? undefined,
    taxonomyTagIds: raw.taxonomyTagIds?.length ? [...raw.taxonomyTagIds] : undefined,
    status: raw.status as ISeat["status"],
    plantId: raw.plantId ?? undefined,
  };
}

function inferCapacityFromLayoutMeta(
  layoutMeta?: ILocationLayoutMeta | null,
): number | undefined {
  if (layoutMeta?.gridCols == null || layoutMeta?.gridRows == null) return undefined;
  return layoutMeta.gridCols * layoutMeta.gridRows;
}

export function mapNestGqlLocationToILocation(raw: INestLocationGql): ILocation {
  return {
    id: raw.id,
    name: raw.name,
    status: raw.status as ELocationStatus,
    environmentTagId: raw.environmentTagId ?? undefined,
    environmentGroupSlug: raw.environmentGroupSlug ?? undefined,
    dimensions: parseDimensions(raw.dimensions),
    seatLayoutMode: (raw.seatLayoutMode ?? undefined) as ESeatLayoutMode | undefined,
    layoutMeta: parseLayoutMeta(raw.layoutMeta),
    occupiedCount: raw.occupiedCount ?? undefined,
    taxonomyTagIds: raw.taxonomyTagIds?.length ? [...raw.taxonomyTagIds] : undefined,
    type: resolveLegacyType(raw),
    environment: (raw.subType ?? undefined) as ELocationSubType | undefined,
    wateringType: (raw.wateringType ?? undefined) as EWateringType | undefined,
    description: raw.description ?? undefined,
    capacity: raw.capacity ?? inferCapacityFromLayoutMeta(raw.layoutMeta),
    occupied_slots: resolveOccupiedSlots(raw),
    specs: undefined,
  };
}

export function mapNestGqlLocationDetailToILocationDetail(raw: INestLocationDetailGql): ILocationDetail {
  return {
    ...mapNestGqlLocationToILocation(raw),
    specs: mapNestSpecBlocksToLegacySpecs(raw.specBlocks),
    plantsInLocation: raw.plants ?? undefined,
    diariesInLocation: raw.diaries ?? undefined,
    seats: raw.seats?.map(mapNestSeatToISeat),
  };
}

function mapLocationSpecBlockModelToNest(
  block: NonNullable<LocationModelType["specBlocks"]>[number],
): INestSpecBlockGql {
  return {
    id: block.id,
    position: block.position ?? 0,
    kind: String(block.kind ?? ""),
    lighting: block.lighting
      ? {
          vegetationLamps: block.lighting.vegetationLamps,
          bloomLamps: block.lighting.bloomLamps,
        }
      : null,
    enclosure: block.enclosure
      ? {
          product: block.enclosure.product
            ? { id: block.enclosure.product.id, name: block.enclosure.product.name }
            : null,
          width: block.enclosure.width ?? null,
          height: block.enclosure.height ?? null,
          depth: block.enclosure.depth ?? null,
        }
      : null,
    space: block.space
      ? {
          width: block.space.width ?? null,
          height: block.space.height ?? null,
          depth: block.space.depth ?? null,
        }
      : null,
    area: block.area
      ? {
          width: block.area.width ?? null,
          depth: block.area.depth ?? null,
        }
      : null,
    airFilter: block.airFilter
      ? {
          filters: block.airFilter.filters,
        }
      : null,
    ventilation: block.ventilation
      ? {
          fans: block.ventilation.fans,
        }
      : null,
  };
}

function mapLocationModelToNestGql(model: LocationModelType): INestLocationGql {
  return {
    id: model.id,
    name: model.name ?? "",
    status: String(model.status ?? "active"),
    environmentTagId: model.environmentTagId ?? null,
    environmentGroupSlug: model.environmentGroupSlug ?? null,
    dimensions: parseDimensions(model.dimensions),
    seatLayoutMode: model.seatLayoutMode ?? null,
    layoutMeta: parseLayoutMeta(model.layoutMeta),
    occupiedCount: model.occupiedCount ?? null,
    taxonomyTagIds: model.taxonomyTagIds?.slice() ?? null,
    wateringType: model.wateringType ?? null,
    description: model.description ?? null,
  };
}

export function mapLocationModelToILocation(model: LocationModelType): ILocation {
  return mapNestGqlLocationToILocation(mapLocationModelToNestGql(model));
}

export function mapLocationModelToILocationDetail(model: LocationModelType): ILocationDetail {
  const rawPlacements = (model as { cultivationUnitPlacements?: unknown }).cultivationUnitPlacements;
  return mapNestGqlLocationDetailToILocationDetail({
    ...mapLocationModelToNestGql(model),
    specBlocks: model.specBlocks?.map(mapLocationSpecBlockModelToNest) ?? null,
    plants: model.plants?.map(p => ({ id: p.id, name: p.name ?? "" })) ?? null,
    diaries: model.diaries?.map(d => ({ id: d.id, title: d.title })) ?? null,
    seats:
      model.seats?.map(seat => ({
        id: seat.id,
        locationId: seat.locationId ?? model.id,
        label: seat.label ?? "",
        width: seat.width ?? null,
        depth: seat.depth ?? null,
        height: seat.height ?? null,
        position: seat.position
          ? { row: seat.position.row ?? 0, col: seat.position.col ?? 0 }
          : null,
        taxonomyTagIds: seat.taxonomyTagIds?.slice() ?? null,
        status: String(seat.status ?? "active"),
        plantId: seat.plantId ?? null,
      })) ?? null,
    cultivationUnitPlacements: Array.isArray(rawPlacements)
      ? (rawPlacements as INestLocationDetailGql["cultivationUnitPlacements"])
      : null,
  });
}

/** Форма (блоки прежнего контракта UI) → вложенные блоки Nest. */
export function mapFormSpecsToNestSpecBlocks(
  specs: TLocationSpecsBlock[] | undefined,
): TNestSpecBlockInput[] {
  if (!specs?.length) return [];

  const out: TNestSpecBlockInput[] = [];

  specs.forEach((block, position) => {
    const tn = (block as { __typename?: string }).__typename;

    if (tn === "ComponentLocationSpecsLighting") {
      const b = block as ILocationSpecsLighting;
      out.push({
        position,
        kind: "lighting",
        lighting: {
          vegetationLamps: b.vegetation_lamps ?? [],
          bloomLamps: b.bloom_lamps ?? [],
        },
      });
      return;
    }

    if (tn === "ComponentLocationSpecsEnclosure") {
      const b = block as ILocationSpecsEnclosure;
      out.push({
        position,
        kind: "enclosure",
        enclosure: {
          productId: enclosureProductId(b.product) ?? null,
          width: b.width ?? null,
          height: b.height ?? null,
          depth: b.depth ?? null,
        },
      });
      return;
    }

    if (tn === "ComponentLocationSpecsSpace") {
      const b = block as ILocationSpecsSpace;
      out.push({
        position,
        kind: "space",
        space: {
          width: b.width ?? null,
          height: b.height ?? null,
          depth: b.depth ?? null,
        },
      });
      return;
    }

    if (tn === "ComponentLocationSpecsArea") {
      const b = block as ILocationSpecsArea;
      out.push({
        position,
        kind: "area",
        area: {
          width: b.width ?? null,
          depth: b.depth ?? null,
        },
      });
      return;
    }

    if (tn === "ComponentLocationSpecsAirFilter") {
      const b = block as ILocationSpecsAirFilter;
      out.push({
        position,
        kind: "air_filter",
        airFilter: {
          filters: b.filters ?? [],
        },
      });
      return;
    }

    if (tn === "ComponentLocationSpecsVentilation") {
      const b = block as ILocationSpecsVentilation;
      out.push({
        position,
        kind: "ventilation",
        ventilation: {
          fans: b.fans ?? [],
        },
      });
    }
  });

  return out;
}

/** Значения формы локации → вход MST `createLocation`. */
export function mapLocationFormToMstCreateInput(values: {
  name: string;
  status: ELocationStatus;
  locationType?: ELocationType;
  environment?: ELocationSubType;
  specs?: TLocationSpecsBlock[];
  wateringType?: EWateringType;
  description?: string;
}): MstCreateLocationInput {
  const specBlocks = mapFormSpecsToNestSpecBlocks(values.specs);

  return {
    name: values.name,
    status: values.status,
    type: values.locationType ?? undefined,
    subType: values.environment ?? undefined,
    wateringType: values.wateringType ?? undefined,
    description: values.description?.trim() ? values.description.trim() : undefined,
    ...(specBlocks.length > 0 ? { specBlocks } : {}),
  };
}

/** Значения формы локации → вход MST `updateLocation`. */
export function mapLocationFormToMstUpdateInput(values: {
  name: string;
  status: ELocationStatus;
  locationType?: ELocationType;
  environment?: ELocationSubType;
  specs?: TLocationSpecsBlock[];
  wateringType?: EWateringType;
  description?: string;
}): MstUpdateLocationInput {
  const specBlocks = mapFormSpecsToNestSpecBlocks(values.specs);

  return {
    name: values.name,
    status: values.status,
    type: values.locationType ?? null,
    subType: values.environment ?? null,
    wateringType: values.wateringType ?? null,
    description: values.description?.trim() ? values.description.trim() : null,
    ...(specBlocks.length > 0 ? { specBlocks } : {}),
  };
}
