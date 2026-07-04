import { observer } from "mobx-react-lite";

import { Grid, Spin } from "antd";
import {
  UxChartPanel,
  UxMaterialSymbol,
  UxPageHeader,
  techOrganicColors,
  techOrganicSpacing,
  techOrganicTypography,
} from "@growing/ui";

import { usePlant } from "@/core/hooks";
import { GrowPlantCareSection } from "@/modules/Grow/components";
import type { EPeriod } from "@/core/enums";
import { formatGrowSubtitle, formatPlacementStageLabel } from "@/modules/Grow/utils/growPresentationUtils";

/** Placeholder chart data — будет заменено реальными метриками (полив, температура, влажность). */
const PLACEHOLDER_CHART_VALUES = [20, 35, 40, 55, 50, 65, 60];
const PLACEHOLDER_AXIS_LABELS = ["ПН", "СР", "ПТ", "СЕГОДНЯ"];

const { useBreakpoint } = Grid;

export const GrowPlantPage = observer(() => {
  const { plantId, plant, isLoading } = usePlant();
  const screens = useBreakpoint();
  const isWide = screens.lg ?? false;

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
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "stretch",
        gap: techOrganicSpacing.xl,
        flex: "0 0 auto",
        width: "100%",
        minWidth: 0,
      }}
    >
      <UxPageHeader
        variant="detail"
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
          gridTemplateColumns: isWide ? "minmax(0, 7fr) minmax(0, 5fr)" : "minmax(0, 1fr)",
          gap: techOrganicSpacing.xl,
          width: "100%",
          minWidth: 0,
        }}
      >
        {plantId ? (
          <GrowPlantCareSection
            plantId={plantId}
            startedAt={plant.startedAt}
            period={plant.period as EPeriod | undefined}
          />
        ) : null}

        <section
          style={{
            display: "flex",
            flexDirection: "column",
            gap: techOrganicSpacing.md,
            minWidth: 0,
          }}
        >
          <h2
            style={{
              margin: 0,
              display: "flex",
              alignItems: "center",
              gap: techOrganicSpacing.sm,
              ...techOrganicTypography.headlineSm,
              fontFamily: techOrganicTypography.fontSans,
              color: techOrganicColors.onSurface,
            }}
          >
            <UxMaterialSymbol name="monitoring" size={24} style={{ color: techOrganicColors.secondary }} />
            Метрики роста
          </h2>

          <UxChartPanel
            title="Динамика увлажнения"
            values={PLACEHOLDER_CHART_VALUES}
            axisLabels={PLACEHOLDER_AXIS_LABELS}
            height={140}
          />
        </section>
      </div>
    </div>
  );
});
