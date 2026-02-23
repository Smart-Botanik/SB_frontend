import { useCallback } from "react";

import type { IDeletePlantRequestDto } from "@/interfaces";

import { useDeletePlantMutation } from "@/core/api";

export const useDeletePlantRequests = () => {
  const [deletePlant, { isLoading: isDeletingPlant }] =
    useDeletePlantMutation();
  const handleDeletePlant = useCallback(
    async ({ plantId, diaryId }: IDeletePlantRequestDto) => {
      await deletePlant({ plantId, diaryId }).unwrap();
    },
    [deletePlant]
  );

  return {
    deletePlant: handleDeletePlant,
    isDeletingPlant,
  };
};
