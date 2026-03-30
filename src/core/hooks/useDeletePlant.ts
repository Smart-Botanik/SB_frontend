import { useCallback } from "react";

import { useParams } from "react-router-dom";

import { useDeletePlantMutation } from "@/core/api";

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
