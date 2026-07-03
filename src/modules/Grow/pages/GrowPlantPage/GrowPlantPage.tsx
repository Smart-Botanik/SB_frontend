import { observer } from "mobx-react-lite";

import { Button, Spin } from "antd";
import {
  UxChartPanel,
  UxEventTimeline,
  UxPageHeader,
  techOrganicColors,
  techOrganicSpacing,
} from "@growing/ui";

import { usePlant, usePlantEventsTimeline } from "@/core/hooks";
import { GrowPlantCalendarSection } from "@/modules/Grow/components";
import type { EPeriod } from "@/core/enums";
import {
  formatGrowSubtitle,
  formatPlacementStageLabel,
  mapGrowEventsToTimelineItems,
} from "@/modules/Grow/utils/growPresentationUtils";

export const GrowPlantPage = observer(() => {
  const { plantId, plant, isLoading } = usePlant();
  const timeline = usePlantEventsTimeline(plantId ?? "", 20);

  if (isLoading && !plant) {
    return (
      <div style={{ display: "flex", justifyContent: "center", padding: techOrganicSpacing.xl }}>
        <Spin size="large" />
      </div>
    );
  }

  if (!plant) {
    return (
      <p style={{ color: techOrganicColors.onSurfaceVariant, margin: 0 }}>
        Растение не найдено.
      </p>
    );
  }

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: techOrganicSpacing.xl }}>
      <UxPageHeader
        title={plant.title ?? "Растение"}
        subtitle={formatGrowSubtitle([
          formatPlacementStageLabel(plant.placementStage),
          plant.currentLocation?.name,
          plant.current_phase ?? plant.period,
        ])}
      />

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "minmax(0, 7fr) minmax(0, 5fr)",
          gap: techOrganicSpacing.xl,
        }}
      >
        <div style={{ display: "flex", flexDirection: "column", gap: techOrganicSpacing.sm }}>
          <UxEventTimeline
            title="История ухода"
            actionLabel={timeline.hasMore ? "Загрузить ещё" : undefined}
            items={mapGrowEventsToTimelineItems(timeline.events)}
          />
          {timeline.hasMore ? (
            <Button
              type="link"
              loading={timeline.isLoadingMore}
              onClick={() => void timeline.loadMore()}
              style={{ alignSelf: "flex-start", padding: 0 }}
            >
              Показать ранние события
            </Button>
          ) : null}
        </div>
        <UxChartPanel
          title="Метрики роста"
          values={[20, 35, 40, 55, 50, 65, 60]}
          axisLabels={["ПН", "СР", "ПТ", "СЕГОДНЯ"]}
          height={140}
        />
      </div>

      {plantId ? (
        <GrowPlantCalendarSection
          plantId={plantId}
          startedAt={plant.startedAt}
          period={plant.period as EPeriod | undefined}
        />
      ) : null}
    </div>
  );
});
