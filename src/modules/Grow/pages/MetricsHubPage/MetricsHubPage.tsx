import { observer } from "mobx-react-lite";

import { Spin } from "antd";
import {
  UxMaterialSymbol,
  UxMetricCard,
  UxPageHeader,
  UxQuickActionBar,
  techOrganicColors,
  techOrganicSpacing,
} from "@growing/ui";

import { useAppRouter, useLocations, useMetrics, useUser } from "@/core/hooks";
import { useRootMstStore } from "@/core/store-mst/provider";
import {
  buildMetricCardSparkline,
  formatGrowRelativeTime,
  formatGrowSubtitle,
} from "@/modules/Grow/utils/growPresentationUtils";

export const MetricsHubPage = observer(() => {
  const store = useRootMstStore();
  const { userData } = useUser();
  const { metrics, isLoading } = useMetrics();
  const { locations } = useLocations();
  const { goToMetricPage } = useAppRouter();

  const totalPlants = metrics.reduce((sum, metric) => sum + metric.plantIds.length, 0);
  const greetingName = userData?.username?.split(" ")[0] ?? "гровер";

  if (isLoading && metrics.length === 0) {
    return (
      <div style={{ display: "flex", justifyContent: "center", padding: techOrganicSpacing.xl }}>
        <Spin size="large" />
      </div>
    );
  }

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "stretch",
        gap: techOrganicSpacing.xl,
        flex: "0 0 auto",
        width: "100%",
      }}
    >
      <UxPageHeader
        variant="hub"
        title={`Доброе утро, ${greetingName}`}
        subtitle={formatGrowSubtitle([
          `${metrics.length} активных метрик`,
          `${totalPlants} растений`,
          `${locations.length} локаций`,
        ])}
      />

      <UxQuickActionBar
        actions={[
          {
            key: "metric",
            label: "Добавить метрику",
            icon: <UxMaterialSymbol name="add_chart" fill size={16} />,
            primary: true,
            onClick: () => store.uiModals.openCreateMetric(),
          },
          {
            key: "plant",
            label: "Добавить растение",
            icon: <UxMaterialSymbol name="potted_plant" size={16} />,
            onClick: () => store.uiModals.openCreatePlant(),
          },
          {
            key: "location",
            label: "Описать локацию",
            icon: <UxMaterialSymbol name="location_on" size={16} />,
            onClick: () => store.uiModals.openCreateLocation(),
          },
          {
            key: "observation",
            label: "Записать наблюдение",
            icon: <UxMaterialSymbol name="edit_note" size={16} />,
            onClick: () => store.uiModals.openCreateObservation(),
          },
        ]}
      />

      {metrics.length === 0 ? (
        <p style={{ color: techOrganicColors.onSurfaceVariant, margin: 0 }}>
          Пока нет метрик. Создайте первую аналитическую группу, чтобы собрать растения и локации в
          одном дашборде.
        </p>
      ) : (
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))",
            gap: techOrganicSpacing.lg,
          }}
        >
          {metrics.map(metric => (
            <UxMetricCard
              key={metric.id}
              title={metric.name}
              subtitle={formatGrowSubtitle([
                `${metric.locationIds.length} лок.`,
                `${metric.plantIds.length} раст.`,
              ])}
              sparklineValues={buildMetricCardSparkline(metric.id)}
              updatedAt={formatGrowRelativeTime(metric.updatedAt)}
              onClick={() => goToMetricPage(metric.id)}
              style={{ cursor: "pointer" }}
            />
          ))}
        </div>
      )}
    </div>
  );
});
