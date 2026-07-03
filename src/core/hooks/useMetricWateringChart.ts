import { useEffect, useMemo, useState } from "react";

import {
  METRIC_WATERING_CHART_QUERY,
  type MstMetricWateringChartQuery,
} from "@growing/mst-models";

import { useRootMstStore } from "@/core/store-mst/provider";
import {
  type MetricChartPeriodKey,
  metricChartPeriodFrom,
  pickDefaultWateringFieldId,
} from "@/modules/Grow/utils/metricWateringChartUtils";

export function useMetricWateringChart(metricId: string | undefined) {
  const store = useRootMstStore();
  const [periodKey, setPeriodKey] = useState<MetricChartPeriodKey>("7d");
  const [activeFieldId, setActiveFieldId] = useState<string | null>(null);
  const [chart, setChart] = useState<MstMetricWateringChartQuery["metricWateringChart"] | null>(
    null,
  );
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [fetchKey, setFetchKey] = useState(0);

  useEffect(() => {
    if (!metricId) {
      setChart(null);
      return;
    }

    let cancelled = false;

    void (async () => {
      setIsLoading(true);
      setError(null);
      try {
        const from = metricChartPeriodFrom(periodKey);
        const result = (await store.query(METRIC_WATERING_CHART_QUERY, {
          metricId,
          from,
          limit: 500,
        })) as MstMetricWateringChartQuery;

        if (!cancelled) {
          setChart(result?.metricWateringChart ?? null);
        }
      } catch (err) {
        if (!cancelled) {
          setError(err instanceof Error ? err.message : String(err));
          setChart(null);
        }
      } finally {
        if (!cancelled) {
          setIsLoading(false);
        }
      }
    })();

    return () => {
      cancelled = true;
    };
  }, [metricId, periodKey, fetchKey, store]);

  const series = chart?.series ?? [];

  useEffect(() => {
    if (series.length === 0) {
      return;
    }
    if (activeFieldId && series.some(item => item.fieldId === activeFieldId)) {
      return;
    }
    setActiveFieldId(pickDefaultWateringFieldId(series));
  }, [series, activeFieldId]);

  const activeSeries = useMemo(
    () => series.find(item => item.fieldId === activeFieldId) ?? null,
    [series, activeFieldId],
  );

  const refetch = () => setFetchKey(key => key + 1);

  return {
    periodKey,
    setPeriodKey,
    activeFieldId,
    setActiveFieldId,
    activeSeries,
    series,
    isLoading,
    error,
    refetch,
  };
}
