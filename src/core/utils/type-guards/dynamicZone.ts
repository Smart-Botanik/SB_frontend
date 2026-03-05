import type { TDynamicZone, TDynamicZoneBlockBase } from "@/interfaces/DynamicZone";

export function getDynamicZoneBlockType(block: TDynamicZoneBlockBase | null | undefined): string {
  if (!block) return "";
  return block.__typename ?? block.__component ?? "";
}

export function isDynamicZoneBlockType<TBlock extends TDynamicZoneBlockBase>(
  block: TDynamicZoneBlockBase | null | undefined,
  type: string
): block is TBlock {
  return getDynamicZoneBlockType(block) === type;
}

export function findDynamicZoneBlock<TBlock extends TDynamicZoneBlockBase>(
  zone: TDynamicZone<TDynamicZoneBlockBase>,
  type: string
): TBlock | undefined {
  if (!zone?.length) return undefined;
  return zone.find(b => getDynamicZoneBlockType(b) === type) as TBlock | undefined;
}
