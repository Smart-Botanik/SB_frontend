import { useEffect } from "react";

import type { IPlantPreview } from "@/interfaces";
import type { PlantModelType } from "@growing/mst-models";

import { useRootMstStore } from "@/core/store-mst/provider";
import { mapPlantModelToPreview } from "@/core/utils/plantMappingUtils";

/** Plants of a diary via mst-gql list + client filter. Wrap consumer in `observer()`. */
export const useDiaryPlants = (diaryId?: string) => {
  const store = useRootMstStore();
  const ui = store.plantsListUi;

  useEffect(() => {
    if (diaryId && !ui.isLoaded && !ui.isLoading) {
      void store.fetchPlants();
    }
  }, [store, diaryId, ui.isLoaded, ui.isLoading]);

  const plants: IPlantPreview[] = diaryId
    ? store.plantsForList
        .filter((plant: PlantModelType) => plant.diaryId === diaryId)
        .map(mapPlantModelToPreview)
    : [];

  return {
    data: plants,
    isLoading: Boolean(diaryId && ui.isLoading),
    refetch: () => store.fetchPlants(),
  };
};
