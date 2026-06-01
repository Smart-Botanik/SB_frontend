import { useCallback, useState } from "react";

import { useRootMstStore } from "@/core/store-mst/provider";
import { mapPlantModelToIPlant } from "@/core/utils/plantMappingUtils";

export const useCreateNestPlantEvent = () => {
  const store = useRootMstStore();
  const [isCreating, setIsCreating] = useState(false);
  const [isFailed, setIsFailed] = useState(false);

  const createNestPlantEvent = useCallback(
    async (params: { plantId: string; actionPath: string; payloadJson: string }) => {
      setIsCreating(true);
      setIsFailed(false);

      try {
        const plant = await store.createNestPlantEvent(params);
        const merged = store.plants.get(plant.id) ?? plant;
        return mapPlantModelToIPlant(merged);
      } catch (error) {
        setIsFailed(true);
        throw error;
      } finally {
        setIsCreating(false);
      }
    },
    [store],
  );

  return {
    createNestPlantEvent,
    isCreating,
    isFailed,
  };
};
