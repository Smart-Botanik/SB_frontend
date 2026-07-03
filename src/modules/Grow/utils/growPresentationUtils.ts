import dayjs from "dayjs";

import type { ILocation, IPlantPreview } from "@/interfaces";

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
