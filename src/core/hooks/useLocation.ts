import { useEffect } from "react";

import type { ILocationDetail } from "@/interfaces";

import { useRootMstStore } from "@/core/store-mst/provider";
import { mapLocationModelToILocationDetail } from "@/core/utils/locationMappingUtils";

/** Single location via mst-gql. Wrap consumer in `observer()`. */
export const useLocation = (locationId?: string) => {
  const store = useRootMstStore();
  const ui = store.locationDetailUi;

  useEffect(() => {
    if (locationId) {
      void store.fetchLocation(locationId);
    }
  }, [store, locationId]);

  const model = locationId ? store.locations.get(locationId) : undefined;
  const mapped: ILocationDetail | undefined = model
    ? mapLocationModelToILocationDetail(model)
    : undefined;
  const isLoading = Boolean(locationId && ui.locationId === locationId && ui.isLoading);

  return {
    data: mapped,
    isLoading,
    error: ui.locationId === locationId ? ui.error : null,
  };
};
