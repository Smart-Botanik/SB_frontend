import dayjs from "dayjs";

import type { MstMetricWateringChartQuery } from "@growing/mst-models";

export type MetricChartPeriodKey = "7d" | "30d" | "season";

export type MetricWateringChartSeries =
  MstMetricWateringChartQuery["metricWateringChart"]["series"][number];

const CHART_FIELD_META: Record<string, { label: string; color: string }> = {
  "plant.watering.solution.ph": { label: "pH раствора", color: "#059669" },
  "plant.watering.solution.ppm": { label: "PPM раствора", color: "#3b82f6" },
  "plant.watering.drainage.ph": { label: "pH дренажа", color: "#10b981" },
  "plant.watering.drainage.ppm": { label: "PPM дренажа", color: "#6366f1" },
};

export const METRIC_CHART_PERIODS: Array<{ key: MetricChartPeriodKey; label: string }> = [
  { key: "7d", label: "7Д" },
  { key: "30d", label: "30Д" },
  { key: "season", label: "СЕЗОН" },
];

export function metricChartPeriodFrom(key: MetricChartPeriodKey): string | undefined {
  const now = dayjs();
  switch (key) {
    case "7d":
      return now.subtract(7, "day").startOf("day").toISOString();
    case "30d":
      return now.subtract(30, "day").startOf("day").toISOString();
    case "season":
      return now.subtract(180, "day").startOf("day").toISOString();
  }
}

export function resolveWateringChartFieldMeta(fieldId: string, fallbackLabel: string) {
  return CHART_FIELD_META[fieldId] ?? { label: fallbackLabel, color: "#006d40" };
}

export function aggregateWateringPointsByDay(
  points: MetricWateringChartSeries["points"],
): { values: number[]; axisLabels: string[] } {
  if (points.length === 0) {
    return { values: [], axisLabels: [] };
  }

  const buckets = new Map<string, number[]>();
  for (const point of points) {
    const dayKey = dayjs(point.timestamp).format("YYYY-MM-DD");
    const bucket = buckets.get(dayKey) ?? [];
    bucket.push(point.value);
    buckets.set(dayKey, bucket);
  }

  const sorted = [...buckets.entries()].sort(([a], [b]) => a.localeCompare(b));
  return {
    values: sorted.map(([, values]) => values.reduce((sum, value) => sum + value, 0) / values.length),
    axisLabels: sorted.map(([dayKey]) => dayjs(dayKey).format("DD MMM")),
  };
}

export function pickDefaultWateringFieldId(series: MetricWateringChartSeries[]): string | null {
  const withPoints = series.find(item => item.points.length > 0);
  return withPoints?.fieldId ?? series[0]?.fieldId ?? null;
}

export function buildWateringChartSeriesOptions(series: MetricWateringChartSeries[]) {
  return series.map(item => {
    const meta = resolveWateringChartFieldMeta(item.fieldId, item.label);
    return {
      key: item.fieldId,
      label: meta.label,
      color: meta.color,
      pointCount: item.points.length,
    };
  });
}
