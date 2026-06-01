import { useEffect } from "react";

import type { IPlantPreview } from "@/interfaces";

import { useRootMstStore } from "@/core/store-mst/provider";
import { mapPlantModelToPreview } from "@/core/utils/plantMappingUtils";

/** Plants list via mst-gql. Wrap consumer in `observer()`. */
export const usePlants = () => {
  const store = useRootMstStore();
  const ui = store.plantsListUi;

  useEffect(() => {
    void store.fetchPlants();
  }, [store]);

  const plants: IPlantPreview[] = store.plantsForList.map(mapPlantModelToPreview);

  return {
    plants,
    isLoaded: ui.isLoaded,
    isLoading: ui.isLoading,
    error: ui.error,
    refetch: () => store.fetchPlants(),
  };
};
