import dayjs from "dayjs";

import { PLANT_HEALTH_ACTION_PATH_STRINGS, PLANT_PLACEMENT_ACTION_PATHS } from "@growing/contracts";
import type { Event } from "@growing/contracts";
import type { UxEventTimelineItem } from "@growing/ui";

import type { ILocation, IPlantPreview } from "@/interfaces";

import { GROW_REGISTRY_PROFILE_ACTION_PATHS } from "../constants/growRegistryProfiles";

const GROW_EVENT_TITLE_BY_ACTION_PATH: Record<string, string> = {
  [PLANT_PLACEMENT_ACTION_PATHS.planned]: "Запланировано на локацию",
  [PLANT_PLACEMENT_ACTION_PATHS.poolAdded]: "Добавлено в пул «на высадку»",
  [PLANT_PLACEMENT_ACTION_PATHS.seated]: "Высажено",
  [PLANT_PLACEMENT_ACTION_PATHS.transplant]: "Пересадка",
  [PLANT_HEALTH_ACTION_PATH_STRINGS.resolve]: "Проблема закрыта",
  [PLANT_HEALTH_ACTION_PATH_STRINGS.update]: "Обновление лечения",
  "common.plant.created": "Растение создано",
  ...Object.fromEntries(
    Object.entries(GROW_REGISTRY_PROFILE_ACTION_PATHS).map(([, path]) => [
      path,
      path.includes("climate")
        ? "Климатическое наблюдение"
        : path.includes("watering")
          ? "Полив"
          : path.includes("treatment")
            ? "Обработка"
            : path.includes("size")
              ? "Измерение размера"
              : path,
    ]),
  ),
};

export function formatGrowEventTitle(actionPath: string): string {
  return GROW_EVENT_TITLE_BY_ACTION_PATH[actionPath] ?? actionPath.split(".").slice(-2).join(" · ");
}

export function mapGrowEventsToTimelineItems(events: Event[]): UxEventTimelineItem[] {
  return events.map((event, index) => ({
    id: event.id,
    title: formatGrowEventTitle(event.actionPath),
    timestamp: dayjs(event.timestamp).format("DD MMM, HH:mm"),
    featured: index === 0,
  }));
}

export function collectMetricPlantIds(
  plantIds: string[],
  projection?: {
    planned: Array<{ plant: { id: string } }>;
    readyToPlant: Array<{ plant: { id: string } }>;
    seated: Array<{ plant: { id: string } }>;
    withoutLocation: Array<{ plant: { id: string } }>;
  } | null,
): string[] {
  const ids = new Set(plantIds);
  if (projection) {
    for (const list of [
      projection.planned,
      projection.readyToPlant,
      projection.seated,
      projection.withoutLocation,
    ]) {
      for (const ctx of list) {
        ids.add(ctx.plant.id);
      }
    }
  }
  return [...ids];
}

export function buildPlantNameById(
  plantIds: string[],
  projection?: {
    planned: Array<{ plant: { id: string; name: string } }>;
    readyToPlant: Array<{ plant: { id: string; name: string } }>;
    seated: Array<{ plant: { id: string; name: string } }>;
    withoutLocation: Array<{ plant: { id: string; name: string } }>;
  } | null,
  storePlants?: Map<string, { name?: string | null }>,
): Map<string, string> {
  const map = new Map<string, string>();
  if (projection) {
    for (const list of [
      projection.planned,
      projection.readyToPlant,
      projection.seated,
      projection.withoutLocation,
    ]) {
      for (const ctx of list) {
        map.set(ctx.plant.id, ctx.plant.name);
      }
    }
  }
  for (const id of plantIds) {
    if (!map.has(id)) {
      const fromStore = storePlants?.get(id)?.name;
      if (fromStore) {
        map.set(id, fromStore);
      }
    }
  }
  return map;
}

export function mapMetricActivityToTimelineItems(
  events: Event[],
  plantNameById: Map<string, string>,
): UxEventTimelineItem[] {
  return events.map((event, index) => {
    const plantName = plantNameById.get(event.targetId);
    return {
      id: event.id,
      title: plantName
        ? `${formatGrowEventTitle(event.actionPath)} · ${plantName}`
        : formatGrowEventTitle(event.actionPath),
      timestamp: dayjs(event.timestamp).format("DD MMM, HH:mm"),
      featured: index === 0,
    };
  });
}

export function formatGrowRelativeTime(iso?: string | null): string {
  if (!iso) {
    return "";
  }
  const date = dayjs(iso);
  const diffHours = dayjs().diff(date, "hour");
  if (diffHours < 1) {
    return "только что";
  }
  if (diffHours < 24) {
    return `${diffHours}ч назад`;
  }
  if (diffHours < 48) {
    return "вчера";
  }
  return date.format("D MMM");
}

export function formatGrowSubtitle(parts: Array<string | number | undefined | null>): string {
  return parts.filter(Boolean).join(" · ");
}

export function buildMetricCardSparkline(seed: string): number[] {
  let hash = 0;
  for (let i = 0; i < seed.length; i += 1) {
    hash = (hash + seed.charCodeAt(i) * (i + 1)) % 997;
  }
  return Array.from({ length: 7 }, (_, index) => 30 + ((hash + index * 17) % 70));
}

export function formatLocationCardSubtitle(
  location: Pick<ILocation, "seatLayoutMode" | "type" | "environment">,
): string {
  return formatGrowSubtitle([location.seatLayoutMode, location.type, location.environment]);
}

const PLACEMENT_STAGE_LABELS: Record<string, string> = {
  planned: "запланировано",
  ready_to_plant: "на высадку",
  seated: "высажено",
  none: "без стадии",
};

export function formatPlacementStageLabel(stage?: string | null): string {
  if (!stage) {
    return "";
  }
  return PLACEMENT_STAGE_LABELS[stage] ?? stage;
}

export function formatPlantPreviewSubtitle(plant: IPlantPreview): string {
  return formatGrowSubtitle([
    formatPlacementStageLabel(plant.placementStage),
    plant.currentLocation?.name ?? plant.current_location?.name,
    plant.currentSeat?.label,
  ]);
}

export function groupPlantsByPlacementStage(plants: IPlantPreview[]) {
  const grouped = {
    planned: [] as IPlantPreview[],
    readyToPlant: [] as IPlantPreview[],
    seated: [] as IPlantPreview[],
    other: [] as IPlantPreview[],
  };

  for (const plant of plants) {
    switch (plant.placementStage) {
      case "planned":
        grouped.planned.push(plant);
        break;
      case "ready_to_plant":
        grouped.readyToPlant.push(plant);
        break;
      case "seated":
        grouped.seated.push(plant);
        break;
      default:
        grouped.other.push(plant);
        break;
    }
  }

  return grouped;
}
