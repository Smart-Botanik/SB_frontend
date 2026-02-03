import { useCallback } from "react";

import { useDeletePlantMutation } from "@/core/api";
import { useParams } from "react-router-dom";

export const useDeletePlant = () => {
  const { diaryId } = useParams<{ diaryId: string }>();
  const [deletePlant, { isLoading, isError }] = useDeletePlantMutation();

  const handleDelete = useCallback(
    async (plantId: string) => {
      try {
        await deletePlant({ diaryId: diaryId || "", plantId }).unwrap();
      } catch (error) {
        throw error;
      }
    },
    [deletePlant, diaryId]
  );

  return {
    deletePlant: handleDelete,
    isLoading,
    isError,
  };
};
