import { useEffect } from "react";

import type { ILocation } from "@/interfaces";

import { useRootMstStore } from "@/core/store-mst/provider";
import { mapLocationModelToILocation } from "@/core/utils/locationMappingUtils";

/** Active locations for form selects. Wrap consumer in `observer()`. */
export const useActiveLocations = () => {
  const store = useRootMstStore();
  const ui = store.locationsListUi;

  useEffect(() => {
    void store.fetchLocations();
  }, [store]);

  const locations: ILocation[] = store.locationsForList
    .map(mapLocationModelToILocation)
    .filter((loc: ILocation) => loc.status === "active");

  return {
    locations,
    isLoaded: ui.isLoaded,
    isLoading: ui.isLoading,
    error: ui.error,
  };
};
