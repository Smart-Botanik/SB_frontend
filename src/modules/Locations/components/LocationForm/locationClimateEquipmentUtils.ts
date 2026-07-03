import type { IProduct } from "@/interfaces";
import type {
  ELocationType,
  IEquipmentAirFilter,
  IEquipmentLamp,
  IEquipmentVentilationFan,
  ILocationSpecsAirFilter,
  ILocationSpecsLighting,
  ILocationSpecsVentilation,
} from "@/interfaces";

import { EBrandCategory, EProductCategory } from "@/core/enums";

export function shouldShowLocationClimateEquipment(locationType?: ELocationType): boolean {
  return locationType === "indoor" || locationType === "greenhouse";
}

/** @deprecated use shouldShowLocationClimateEquipment */
export const shouldShowLocationLamps = shouldShowLocationClimateEquipment;

function buildEquipmentProduct(
  product: { documentId?: string; name?: string } | undefined,
  category: EProductCategory,
  brandCategory: EBrandCategory,
): IProduct | null {
  const id = product?.documentId;
  const name = product?.name;
  if (!name) return null;
  return {
    id: id || `custom-${name}`,
    name,
    avatar: { url: "" },
    category,
    brand: {
      id: "",
      avatar: { url: "" },
      name: "",
      category: brandCategory,
    },
  };
}

export function getLampProduct(lamp: IEquipmentLamp): IProduct | null {
  return buildEquipmentProduct(lamp.product, EProductCategory.LAMP, EBrandCategory.LAMP);
}

export function getAirFilterProduct(filter: IEquipmentAirFilter): IProduct | null {
  return buildEquipmentProduct(filter.product, EProductCategory.FILTER, EBrandCategory.FILTER);
}

export function getVentilationFanProduct(fan: IEquipmentVentilationFan): IProduct | null {
  return buildEquipmentProduct(
    fan.product,
    EProductCategory.VENTILATION,
    EBrandCategory.VENTILATION,
  );
}

export function mergeLocationLamps(lighting: ILocationSpecsLighting | null | undefined): IEquipmentLamp[] {
  return [...(lighting?.vegetation_lamps ?? []), ...(lighting?.bloom_lamps ?? [])];
}

/** Единый список ламп локации; bloom_lamps зарезервирован для будущей аналитики по фазам. */
export function buildLightingBlockFromLamps(lamps: IEquipmentLamp[]): ILocationSpecsLighting {
  return {
    __typename: "ComponentLocationSpecsLighting",
    vegetation_lamps: lamps,
    bloom_lamps: [],
  };
}

export function buildAirFilterBlockFromFilters(
  filters: IEquipmentAirFilter[],
): ILocationSpecsAirFilter {
  return {
    __typename: "ComponentLocationSpecsAirFilter",
    filters,
  };
}

export function buildVentilationBlockFromFans(
  fans: IEquipmentVentilationFan[],
): ILocationSpecsVentilation {
  return {
    __typename: "ComponentLocationSpecsVentilation",
    fans,
  };
}

export function hasEquipmentDimensions(item: {
  width?: number;
  height?: number;
  depth?: number;
}): boolean {
  return !!(item.width || item.height || item.depth);
}

export function isAirFilterIncomplete(filter: IEquipmentAirFilter): boolean {
  return !filter.product?.name || !hasEquipmentDimensions(filter);
}

export function isVentilationFanIncomplete(fan: IEquipmentVentilationFan): boolean {
  return !fan.product?.name || !hasEquipmentDimensions(fan) || !(fan.count ?? 0);
}

export function isLampIncomplete(lamp: IEquipmentLamp): boolean {
  return (
    !lamp.wattage ||
    !lamp.type ||
    !lamp.width ||
    !lamp.length ||
    !lamp.thickness ||
    !(lamp.count ?? 0) ||
    !lamp.product?.name
  );
}
