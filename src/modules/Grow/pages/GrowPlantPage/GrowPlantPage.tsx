import { observer } from "mobx-react-lite";

import dayjs from "dayjs";
import { Spin } from "antd";
import type { Event } from "@growing/contracts";
import {
  UxChartPanel,
  UxEventTimeline,
  UxPageHeader,
  techOrganicColors,
  techOrganicSpacing,
} from "@growing/ui";

import { usePlant, usePlantEventsTimeline } from "@/core/hooks";
import { formatGrowSubtitle } from "@/modules/Grow/utils/growPresentationUtils";

export const GrowPlantPage = observer(() => {
  const { plantId, plant, isLoading } = usePlant();
  const timeline = usePlantEventsTimeline(plantId ?? "");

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
          plant.placementStage,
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
        <UxEventTimeline
          title="История ухода"
          actionLabel="Все события"
          items={timeline.events.map((event: Event) => ({
            id: event.id,
            title: event.actionPath,
            timestamp: dayjs(event.timestamp).format("DD MMM, HH:mm"),
            featured: timeline.events[0]?.id === event.id,
          }))}
        />
        <UxChartPanel
          title="Метрики роста"
          values={[20, 35, 40, 55, 50, 65, 60]}
          axisLabels={["ПН", "СР", "ПТ", "СЕГОДНЯ"]}
          height={140}
        />
      </div>
    </div>
  );
});
