import { observer } from "mobx-react-lite";
import { useParams } from "react-router-dom";
import { useMemo } from "react";

import { Spin } from "antd";
import type { MstMetricPlantProjectionContext } from "@growing/mst-models";
import {
  UxChartPanel,
  UxEventTimeline,
  UxLocationCard,
  UxPageHeader,
  UxPlantStageSection,
  techOrganicColors,
  techOrganicSpacing,
} from "@growing/ui";

import { useAppRouter, useMetric, useMetricActivityFeed } from "@/core/hooks";
import { useRootMstStore } from "@/core/store-mst/provider";
import {
  buildMetricCardSparkline,
  buildPlantNameById,
  formatGrowRelativeTime,
  formatGrowSubtitle,
  mapMetricActivityToTimelineItems,
} from "@/modules/Grow/utils/growPresentationUtils";

function mapProjectionItems(items: MstMetricPlantProjectionContext[]) {
  return items.map(item => ({
    id: item.plant.id,
    name: item.plant.name,
    subtitle: formatGrowSubtitle([item.locationName, item.seatLabel, item.stageLabel]),
  }));
}

export const MetricDetailPage = observer(() => {
  const { metricId } = useParams();
  const store = useRootMstStore();
  const { data, projection, isLoading } = useMetric(metricId);
  const { goToGrowLocationPage, goToGrowPlantPage } = useAppRouter();
  const activity = useMetricActivityFeed(metricId, data?.plantIds ?? [], projection);
  const plantNameById = useMemo(
    () => buildPlantNameById(data?.plantIds ?? [], projection, store.plants),
    [data?.plantIds, projection, store.plants],
  );

  if (isLoading && !data) {
    return (
      <div style={{ display: "flex", justifyContent: "center", padding: techOrganicSpacing.xl }}>
        <Spin size="large" />
      </div>
    );
  }

  if (!data) {
    return (
      <p style={{ color: techOrganicColors.onSurfaceVariant, margin: 0 }}>
        Метрика не найдена.
      </p>
    );
  }

  const locations = data.locationIds
    .map(id => store.locations.get(id))
    .filter((location): location is NonNullable<typeof location> => location != null)
    .map(location => ({ id: location.id, name: location.name ?? "" }));

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: techOrganicSpacing.xl }}>
      <UxPageHeader
        title={data.name}
        subtitle={formatGrowSubtitle([
          `${data.locationIds.length} локаций`,
          `${data.plantIds.length} растений`,
          formatGrowRelativeTime(data.updatedAt),
        ])}
      />

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
          gap: techOrganicSpacing.lg,
        }}
      >
        <UxChartPanel
          title="Динамика сезона"
          values={buildMetricCardSparkline(data.id)}
          series={[
            { key: "water", label: "Полив", color: "#3b82f6" },
            { key: "height", label: "Высота", color: techOrganicColors.primary },
            { key: "ph", label: "pH", color: "#059669" },
          ]}
          periods={[
            { key: "7d", label: "7Д" },
            { key: "30d", label: "30Д" },
            { key: "season", label: "СЕЗОН" },
          ]}
          activePeriodKey="7d"
          axisLabels={["ПН", "СР", "ПТ", "СЕГОДНЯ"]}
        />
        <UxEventTimeline
          title="Активность"
          maxHeight={320}
          items={mapMetricActivityToTimelineItems(activity.events, plantNameById)}
        />
        {activity.isLoading ? (
          <div style={{ display: "flex", justifyContent: "center", padding: techOrganicSpacing.md }}>
            <Spin size="small" />
          </div>
        ) : null}
        {!activity.isLoading && activity.events.length === 0 ? (
          <p style={{ color: techOrganicColors.onSurfaceVariant, margin: 0, fontSize: 14 }}>
            Пока нет событий по растениям метрики.
          </p>
        ) : null}
      </div>

      {locations.length > 0 ? (
        <section style={{ display: "flex", flexDirection: "column", gap: techOrganicSpacing.md }}>
          <h3
            style={{
              margin: 0,
              color: techOrganicColors.onSurface,
              fontSize: 24,
              fontWeight: 600,
            }}
          >
            Локации
          </h3>
          <div
            style={{
              display: "flex",
              gap: techOrganicSpacing.lg,
              overflowX: "auto",
              paddingBottom: techOrganicSpacing.sm,
            }}
          >
            {locations.map((location, index) => (
              <UxLocationCard
                key={location.id}
                title={location.name}
                plantCount={data.plantIds.length}
                accent={index % 2 === 0 ? "primary" : "secondary"}
                onClick={() => goToGrowLocationPage(location.id)}
              />
            ))}
          </div>
        </section>
      ) : null}

      {projection ? (
        <div style={{ display: "flex", flexDirection: "column", gap: techOrganicSpacing.xl }}>
          <UxPlantStageSection
            stage="planned"
            title="Запланировано"
            count={projection.planned.length}
            items={mapProjectionItems(projection.planned)}
            onItemClick={goToGrowPlantPage}
          />
          <UxPlantStageSection
            stage="pool"
            title="На высадку"
            count={projection.readyToPlant.length}
            items={mapProjectionItems(projection.readyToPlant)}
            onItemClick={goToGrowPlantPage}
          />
          <UxPlantStageSection
            stage="seated"
            title="Высажено"
            count={projection.seated.length}
            items={mapProjectionItems(projection.seated)}
            onItemClick={goToGrowPlantPage}
          />
        </div>
      ) : null}
    </div>
  );
});
