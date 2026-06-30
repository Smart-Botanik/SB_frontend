import { useEffect, useState } from "react";

import type { ICultivationUnitDetail } from "@/interfaces";

import { useRootMstStore } from "@/core/store-mst/provider";
import {
  CULTIVATION_UNIT_READS_FROM_LOCATION,
  mapLocationModelToICultivationUnitDetail,
  type CultivationUnitDataSource,
} from "@/core/utils/locationCultivationUnitAdapter";
import { mapMstCultivationUnitToDetail } from "@/core/utils/cultivationUnitMappingUtils";

/** Single cultivation unit via mst-gql. Wrap consumer in `observer()`. */
export const useCultivationUnit = (cultivationUnitId?: string) => {
  const store = useRootMstStore();
  const locationUi = store.locationDetailUi;
  const cuUi = store.cultivationUnitDetailUi;
  const [dataSource, setDataSource] = useState<CultivationUnitDataSource | null>(null);

  useEffect(() => {
    if (!cultivationUnitId) {
      setDataSource(null);
      return;
    }

    if (!CULTIVATION_UNIT_READS_FROM_LOCATION) {
      setDataSource("legacy-cultivation-unit");
      void store.fetchCultivationUnit(cultivationUnitId);
      return;
    }

    let cancelled = false;

    void (async () => {
      await store.fetchLocation(cultivationUnitId);
      if (cancelled) return;

      if (store.locations.has(cultivationUnitId)) {
        setDataSource("location");
        return;
      }

      setDataSource("legacy-cultivation-unit");
      await store.fetchCultivationUnit(cultivationUnitId);
    })();

    return () => {
      cancelled = true;
    };
  }, [store, cultivationUnitId]);

  const locationModel = cultivationUnitId ? store.locations.get(cultivationUnitId) : undefined;
  const cuModel = cultivationUnitId ? store.cultivationUnits.get(cultivationUnitId) : undefined;

  const mapped: ICultivationUnitDetail | undefined =
    dataSource === "location" && locationModel
      ? mapLocationModelToICultivationUnitDetail(locationModel)
      : dataSource === "legacy-cultivation-unit" && cuModel
        ? mapMstCultivationUnitToDetail(cuModel)
        : undefined;

  const isLoading = Boolean(
    cultivationUnitId &&
      ((dataSource === "location" &&
        locationUi.locationId === cultivationUnitId &&
        locationUi.isLoading) ||
        (dataSource === "legacy-cultivation-unit" &&
          cuUi.cultivationUnitId === cultivationUnitId &&
          cuUi.isLoading) ||
        dataSource === null),
  );

  const isLoaded = Boolean(cultivationUnitId && !isLoading && mapped);

  const error =
    dataSource === "location" && locationUi.locationId === cultivationUnitId
      ? locationUi.error
      : dataSource === "legacy-cultivation-unit" && cuUi.cultivationUnitId === cultivationUnitId
        ? cuUi.error
        : null;

  return {
    data: mapped,
    dataSource,
    isLoading,
    isLoaded,
    error,
    refetch: async () => {
      if (!cultivationUnitId) return;
      if (dataSource === "location" || CULTIVATION_UNIT_READS_FROM_LOCATION) {
        await store.fetchLocation(cultivationUnitId);
        if (store.locations.has(cultivationUnitId)) {
          setDataSource("location");
          return;
        }
      }
      setDataSource("legacy-cultivation-unit");
      await store.fetchCultivationUnit(cultivationUnitId);
    },
  };
};
