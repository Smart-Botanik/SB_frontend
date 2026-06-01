import { useEffect } from "react";

import type { ILocation } from "@/interfaces";

import { useRootMstStore } from "@/core/store-mst/provider";
import { mapLocationModelToILocation } from "@/core/utils/locationMappingUtils";

/** Locations list via mst-gql. Wrap consumer in `observer()`. */
export const useLocations = () => {
  const store = useRootMstStore();
  const ui = store.locationsListUi;

  useEffect(() => {
    void store.fetchLocations();
  }, [store]);

  const locations: ILocation[] = store.locationsForList.map(mapLocationModelToILocation);

  return {
    locations,
    isLoaded: ui.isLoaded,
    isLoading: ui.isLoading,
    error: ui.error,
    refetch: () => store.fetchLocations(),
  };
};
