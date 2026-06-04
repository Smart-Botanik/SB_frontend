import { useEffect } from "react";

import type { PlantGroupModelType } from "@growing/mst-models";

import { useRootMstStore } from "@/core/store-mst/provider";

/** Plant groups (batches) list via mst-gql. Wrap consumer in `observer()`. */
export const usePlantGroups = () => {
  const store = useRootMstStore();
  const ui = store.plantGroupsListUi;

  useEffect(() => {
    void store.fetchPlantGroups();
  }, [store]);

  const plantGroups: PlantGroupModelType[] = store.plantGroupsForList;

  return {
    plantGroups,
    isLoaded: ui.isLoaded,
    isLoading: ui.isLoading,
    error: ui.error,
    refetch: () => store.fetchPlantGroups(),
  };
};
