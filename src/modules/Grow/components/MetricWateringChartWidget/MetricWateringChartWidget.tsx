import { observer } from "mobx-react-lite";

import { Segmented, Spin } from "antd";
import { UxChartPanel, techOrganicColors, techOrganicSpacing } from "@growing/ui";

import { useMetricWateringChart } from "@/core/hooks/useMetricWateringChart";
import {
  METRIC_CHART_PERIODS,
  aggregateWateringPointsByDay,
  buildWateringChartSeriesOptions,
  resolveWateringChartFieldMeta,
} from "@/modules/Grow/utils/metricWateringChartUtils";

type MetricWateringChartWidgetProps = {
  metricId: string;
};

export const MetricWateringChartWidget = observer(function MetricWateringChartWidget({
  metricId,
}: MetricWateringChartWidgetProps) {
  const chart = useMetricWateringChart(metricId);
  const seriesOptions = buildWateringChartSeriesOptions(chart.series);
  const selectableSeries = seriesOptions.filter(item => item.pointCount > 0);
  const activeMeta = chart.activeSeries
    ? resolveWateringChartFieldMeta(chart.activeSeries.fieldId, chart.activeSeries.label)
    : null;
  const { values, axisLabels } = aggregateWateringPointsByDay(chart.activeSeries?.points ?? []);

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: techOrganicSpacing.sm }}>
      {selectableSeries.length > 1 ? (
        <Segmented
          size="small"
          value={chart.activeFieldId ?? undefined}
          options={selectableSeries.map(item => ({
            label: item.label,
            value: item.key,
          }))}
          onChange={value => chart.setActiveFieldId(String(value))}
        />
      ) : null}

      <UxChartPanel
        title="Полив · pH / PPM"
        values={values}
        chartColor={activeMeta?.color}
        series={seriesOptions.map(item => ({
          key: item.key,
          label: item.label,
          color: item.color,
        }))}
        periods={METRIC_CHART_PERIODS}
        activePeriodKey={chart.periodKey}
        onPeriodChange={key => chart.setPeriodKey(key as typeof chart.periodKey)}
        axisLabels={axisLabels}
        placeholder={
          chart.isLoading
            ? "Загрузка…"
            : chart.error
              ? "Не удалось загрузить график"
              : "Нет данных полива за период"
        }
      />

      {chart.isLoading ? (
        <div style={{ display: "flex", justifyContent: "center" }}>
          <Spin size="small" />
        </div>
      ) : null}

      {!chart.isLoading && chart.error ? (
        <p style={{ color: techOrganicColors.error, margin: 0, fontSize: 13 }}>{chart.error}</p>
      ) : null}
    </div>
  );
});
