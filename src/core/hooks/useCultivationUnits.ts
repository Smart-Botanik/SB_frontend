import { useEffect } from "react";



import type { ICultivationUnit } from "@/interfaces";



import { useRootMstStore } from "@/core/store-mst/provider";

import {

  CULTIVATION_UNIT_READS_FROM_LOCATION,

  mapLocationModelToICultivationUnit,

} from "@/core/utils/locationCultivationUnitAdapter";

import { mapMstCultivationUnitToICultivationUnit } from "@/core/utils/cultivationUnitMappingUtils";



export const useCultivationUnits = () => {

  const store = useRootMstStore();

  const ui = CULTIVATION_UNIT_READS_FROM_LOCATION

    ? store.locationsListUi

    : store.cultivationUnitsListUi;



  useEffect(() => {

    if (CULTIVATION_UNIT_READS_FROM_LOCATION) {

      void store.fetchLocations();

      return;

    }

    void store.fetchCultivationUnits();

  }, [store]);



  const cultivationUnits: ICultivationUnit[] = CULTIVATION_UNIT_READS_FROM_LOCATION

    ? store.locationsForList.map(mapLocationModelToICultivationUnit)

    : store.cultivationUnitsForList.map(mapMstCultivationUnitToICultivationUnit);



  return {

    cultivationUnits,

    isLoaded: ui.isLoaded,

    isLoading: ui.isLoading,

    error: ui.error,

    refetch: () =>
      CULTIVATION_UNIT_READS_FROM_LOCATION
        ? store.fetchLocations()
        : store.fetchCultivationUnits(undefined, undefined, true),

  };

};

