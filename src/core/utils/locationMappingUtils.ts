import type { LocationModelType, MstCreateLocationInput, MstUpdateLocationInput } from "@growing/mst-models";

import type { EWateringType } from "@/core/enums";
import type {
  IEquipmentLamp,
  ILocation,
  ILocationDetail,
  ILocationSpecsArea,
  ILocationSpecsEnclosure,
  ILocationSpecsLighting,
  ILocationSpecsSpace,
  TLocationSpecsBlock,
} from "@/interfaces";
import type { ELocationStatus, ELocationSubType, ELocationType } from "@/interfaces/Locations/LocationEnums";

/** Вход мутаций Nest (фрагмент для RTK). */
export type TNestSpecBlockInput = {
  position: number;
  kind: "lighting" | "enclosure" | "space" | "area";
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
};

/** Ответ Nest GraphQL для Location (список). */
export interface INestLocationGql {
  id: string;
  name: string;
  status: string;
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
}

export interface INestLocationDetailGql extends INestLocationGql {
  specBlocks?: INestSpecBlockGql[] | null;
  plants?: { id: string; name: string }[] | null;
  diaries?: { id: string; title?: string | null }[] | null;
}

function asLampArray(v: unknown): IEquipmentLamp[] | undefined {
  if (v == null) return undefined;
  if (Array.isArray(v)) return v as IEquipmentLamp[];
  return undefined;
}

function enclosureProductId(
  product: ILocationSpecsEnclosure["product"],
): string | undefined {
  if (!product) return undefined;
  if (typeof product === "string") return product;
  return product.documentId;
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
      default:
        break;
    }
  }

  return out.length ? out : undefined;
}

export function mapNestGqlLocationToILocation(raw: INestLocationGql): ILocation {
  return {
    id: raw.id,
    name: raw.name,
    status: raw.status as ELocationStatus,
    type: (raw.type ?? undefined) as ELocationType | undefined,
    environment: (raw.subType ?? undefined) as ELocationSubType | undefined,
    wateringType: (raw.wateringType ?? undefined) as EWateringType | undefined,
    description: raw.description ?? undefined,
    capacity: raw.capacity ?? undefined,
    occupied_slots: raw.occupiedSlots ?? undefined,
    specs: undefined,
  };
}

export function mapNestGqlLocationDetailToILocationDetail(raw: INestLocationDetailGql): ILocationDetail {
  return {
    ...mapNestGqlLocationToILocation(raw),
    specs: mapNestSpecBlocksToLegacySpecs(raw.specBlocks),
    plantsInLocation: raw.plants ?? undefined,
    diariesInLocation: raw.diaries ?? undefined,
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
  };
}

export function mapLocationModelToILocation(model: LocationModelType): ILocation {
  return mapNestGqlLocationToILocation({
    id: model.id,
    name: model.name ?? "",
    status: String(model.status ?? "active"),
    type: model.type ?? null,
    subType: model.subType ?? null,
    wateringType: model.wateringType ?? null,
    description: model.description ?? null,
    capacity: model.capacity ?? null,
    occupiedSlots: model.occupiedSlots ?? null,
  });
}

export function mapLocationModelToILocationDetail(model: LocationModelType): ILocationDetail {
  return mapNestGqlLocationDetailToILocationDetail({
    id: model.id,
    name: model.name ?? "",
    status: String(model.status ?? "active"),
    type: model.type ?? null,
    subType: model.subType ?? null,
    wateringType: model.wateringType ?? null,
    description: model.description ?? null,
    capacity: model.capacity ?? null,
    occupiedSlots: model.occupiedSlots ?? null,
    specBlocks: model.specBlocks?.map(mapLocationSpecBlockModelToNest) ?? null,
    plants: model.plants?.map(p => ({ id: p.id, name: p.name ?? "" })) ?? null,
    diaries: model.diaries?.map(d => ({ id: d.id, title: d.title })) ?? null,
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
  wateringType?: EWateringType;
  description?: string;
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
    wateringType: values.wateringType ?? undefined,
    description: values.description?.trim() ? values.description.trim() : undefined,
    capacity: values.capacity ?? undefined,
    occupiedSlots: values.occupiedSlots ?? undefined,
    specBlocks: specBlocks.length ? specBlocks : undefined,
  };
}

/** Значения формы локации → вход MST `updateLocation`. */
export function mapLocationFormToMstUpdateInput(values: {
  name: string;
  status: ELocationStatus;
  locationType?: ELocationType;
  environment?: ELocationSubType;
  wateringType?: EWateringType;
  description?: string;
  capacity?: number;
  occupiedSlots?: number;
  specs?: TLocationSpecsBlock[];
}): MstUpdateLocationInput {
  return {
    name: values.name,
    status: values.status,
    type: values.locationType ?? null,
    subType: values.environment ?? null,
    wateringType: values.wateringType ?? null,
    description: values.description?.trim() ? values.description.trim() : null,
    capacity: values.capacity ?? null,
    occupiedSlots: values.occupiedSlots ?? null,
    specBlocks: mapFormSpecsToNestSpecBlocks(values.specs),
  };
}
