import type { ICultivationUnit } from "@/interfaces";
import type {
  ILocationSpecsArea,
  ILocationSpecsEnclosure,
  ILocationSpecsSpace,
} from "@/interfaces";

import { findDynamicZoneBlock } from "./type-guards/dynamicZone";

export function formatDimensions(
  values: { width?: number; height?: number; depth?: number },
  includeHeight = true,
): string | null {
  const parts: string[] = [];
  if (values.width != null) parts.push(`${values.width} мм`);
  if (includeHeight && values.height != null) parts.push(`${values.height} мм`);
  if (values.depth != null) parts.push(`${values.depth} мм`);
  return parts.length ? parts.join(" × ") : null;
}

export interface CultivationUnitSpecRow {
  key: string;
  label: string;
  value: string;
}

export function getCultivationUnitSpecRows(unit: ICultivationUnit): CultivationUnitSpecRow[] {
  const specs = unit.specs ?? [];
  const enclosure = findDynamicZoneBlock<ILocationSpecsEnclosure>(
    specs,
    "ComponentLocationSpecsEnclosure",
  );
  const space = findDynamicZoneBlock<ILocationSpecsSpace>(specs, "ComponentLocationSpecsSpace");
  const area = findDynamicZoneBlock<ILocationSpecsArea>(specs, "ComponentLocationSpecsArea");

  const rows: CultivationUnitSpecRow[] = [];

  if (unit.capacity != null) {
    const occupied =
      unit.occupied_slots != null ? ` (занято: ${unit.occupied_slots})` : "";
    rows.push({
      key: "capacity",
      label: "Мест для растений",
      value: `${unit.capacity}${occupied}`,
    });
  }

  const enclosureSize = enclosure ? formatDimensions(enclosure, true) : null;
  if (enclosureSize) {
    rows.push({ key: "enclosure", label: "Габариты корпуса", value: enclosureSize });
  }

  const spaceSize = space ? formatDimensions(space, true) : null;
  if (spaceSize) {
    rows.push({ key: "space", label: "Размер пространства", value: spaceSize });
  }

  const areaSize = area ? formatDimensions(area, false) : null;
  if (areaSize) {
    rows.push({ key: "area", label: "Площадь участка", value: areaSize });
  }

  return rows;
}

export function formatCultivationUnitSpecRowsCompact(rows: CultivationUnitSpecRow[]): string | null {
  if (!rows.length) return null;
  return rows.map(row => `${row.label}: ${row.value}`).join(" · ");
}
