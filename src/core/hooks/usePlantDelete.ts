import { useCallback } from "react";

import { useDeletePlantMutation } from "@/core/api";

interface IUsePlantDeleteOptions {
  onSuccess?: () => void;
  onError?: (error: unknown) => void;
}

export const usePlantDelete = (options?: IUsePlantDeleteOptions) => {
  const [deletePlant, { isLoading, isError }] = useDeletePlantMutation();

  const handleDelete = useCallback(
    async (plantId: string) => {
      try {
        await deletePlant({ plantId }).unwrap();
        options?.onSuccess?.();
      } catch (error) {
        options?.onError?.(error);
        throw error;
      }
    },
    [deletePlant, options]
  );

  return {
    deletePlant: handleDelete,
    isLoading,
    isError,
  };
};
