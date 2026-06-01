import { useCallback, useState } from "react";

import { useParams } from "react-router-dom";

import { useRootMstStore } from "@/core/store-mst/provider";

export const useDeletePlant = () => {
  const store = useRootMstStore();
  const [isLoading, setIsLoading] = useState(false);
  const [isError, setIsError] = useState(false);

  const handleDelete = useCallback(
    async (plantId: string) => {
      setIsLoading(true);
      setIsError(false);

      try {
        await store.deletePlant(plantId);
      } catch (error) {
        setIsError(true);
        throw error;
      } finally {
        setIsLoading(false);
      }
    },
    [store],
  );

  return {
    deletePlant: handleDelete,
    isLoading,
    isError,
  };
};
