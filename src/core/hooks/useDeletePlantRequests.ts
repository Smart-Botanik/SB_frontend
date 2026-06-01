import { useCallback, useState } from "react";

import type { IDeletePlantRequestDto } from "@/interfaces";

import { useRootMstStore } from "@/core/store-mst/provider";

export const useDeletePlantRequests = () => {
  const store = useRootMstStore();
  const [isDeletingPlant, setIsDeletingPlant] = useState(false);

  const handleDeletePlant = useCallback(
    async ({ plantId }: IDeletePlantRequestDto) => {
      setIsDeletingPlant(true);

      try {
        await store.deletePlant(plantId);
      } finally {
        setIsDeletingPlant(false);
      }
    },
    [store],
  );

  return {
    deletePlant: handleDeletePlant,
    isDeletingPlant,
  };
};
