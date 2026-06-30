import { useCallback, useEffect, useState } from "react";

import { useRootMstStore } from "@/core/store-mst/provider";

import type { MstMetricListFields, MstMetricPlantProjection } from "@growing/mst-models";

export type UseMetricsOptions = {
  status?: "active" | "archived" | null;
  autoFetch?: boolean;
};

export const useMetrics = (options: UseMetricsOptions = {}) => {
  const store = useRootMstStore();
  const { status = null, autoFetch = true } = options;

  useEffect(() => {
    if (autoFetch) {
      void store.fetchMetrics(undefined, undefined, status);
    }
  }, [autoFetch, status, store]);

  const refetch = useCallback(
    () => store.fetchMetrics(undefined, undefined, status),
    [status, store],
  );

  return {
    metrics: store.metricsForList as MstMetricListFields[],
    isLoading: store.metricsListUi.isLoading,
    isLoaded: store.metricsListUi.isLoaded,
    error: store.metricsListUi.error,
    refetch,
    createMetric: store.createMetric.bind(store),
    deleteMetric: store.deleteMetric.bind(store),
  };
};

export type UseMetricOptions = {
  autoFetch?: boolean;
};

export const useMetric = (metricId?: string, options: UseMetricOptions = {}) => {
  const store = useRootMstStore();
  const { autoFetch = true } = options;

  useEffect(() => {
    if (autoFetch && metricId) {
      void store.fetchMetric(metricId);
    }
  }, [autoFetch, metricId, store]);

  const metric = metricId ? store.metrics.get(metricId) : undefined;
  const projection = store.metricDetailUi.projection as MstMetricPlantProjection | null | undefined;

  return {
    data: metric as MstMetricListFields | undefined,
    projection,
    isLoading: store.metricDetailUi.isLoading,
    error: store.metricDetailUi.error,
    refetch: metricId ? () => store.fetchMetric(metricId) : undefined,
    updateMetric: store.updateMetric.bind(store),
    attachLocations: (locationIds: string[]) =>
      metricId ? store.attachLocationsToMetric(metricId, locationIds) : Promise.reject(),
    detachLocations: (locationIds: string[]) =>
      metricId ? store.detachLocationsFromMetric(metricId, locationIds) : Promise.reject(),
    attachPlants: (plantIds: string[]) =>
      metricId ? store.attachPlantsToMetric(metricId, plantIds) : Promise.reject(),
    detachPlants: (plantIds: string[]) =>
      metricId ? store.detachPlantsFromMetric(metricId, plantIds) : Promise.reject(),
  };
};

export const useCreatePlantWithMetric = () => {
  const store = useRootMstStore();
  const [isPending, setIsPending] = useState(false);

  const createPlantWithMetric = useCallback(
    async (...args: Parameters<typeof store.createPlantWithMetric>) => {
      setIsPending(true);
      try {
        return await store.createPlantWithMetric(...args);
      } finally {
        setIsPending(false);
      }
    },
    [store],
  );

  return { createPlantWithMetric, isPending };
};
