import { useEffect } from "react";

import { useParams } from "react-router-dom";

import type { IPlant } from "@/interfaces";

import { useRootMstStore } from "@/core/store-mst/provider";
import { mapPlantModelToIPlant } from "@/core/utils/plantMappingUtils";

/**
 * Single plant via mst-gql. Consumer should be wrapped in `observer()`.
 */
export const usePlant = () => {
  const { plantId } = useParams();
  const store = useRootMstStore();
  const ui = store.plantDetailUi;

  useEffect(() => {
    if (plantId) {
      void store.fetchPlant(plantId);
    }
  }, [store, plantId]);

  const model = plantId ? store.plants.get(plantId) : undefined;
  const plant: IPlant | undefined = model ? mapPlantModelToIPlant(model) : undefined;
  const isLoading = Boolean(plantId && ui.plantId === plantId && ui.isLoading);

  return {
    plantId,
    plant,
    isLoading,
    error: ui.plantId === plantId ? ui.error : null,
  };
};
