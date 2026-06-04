import { useCallback, useState } from "react";

import { useParams } from "react-router-dom";

import type { ICreatePlantForm } from "@/interfaces";

import { useAppRouter } from "./ui";
import { usePlant } from "./usePlant";
import { useRootMstStore } from "@/core/store-mst/provider";
import { mapPlantFormToMstUpdateInput } from "@/core/utils/plantMappingUtils";

export const useEditPlant = () => {
  const { diaryId, plantId } = useParams();
  const store = useRootMstStore();
  const { plant, isLoading } = usePlant();
  const [isSaving, setIsSaving] = useState(false);
  const [isFailed, setIsFailed] = useState(false);
  const { goToPlantPage } = useAppRouter();

  const editPlant = useCallback(
    async (plantForm: ICreatePlantForm) => {
      if (!plantId) {
        return;
      }

      setIsSaving(true);
      setIsFailed(false);

      try {
        await store.updatePlant(plantId, mapPlantFormToMstUpdateInput(plantForm, diaryId));
        void store.fetchPlant(plantId);

        if (diaryId) {
          goToPlantPage(diaryId, plantId);
        }
      } catch (error) {
        console.error("Failed to update plant:", error);
        setIsFailed(true);
        throw error;
      } finally {
        setIsSaving(false);
      }
    },
    [plantId, diaryId, store, goToPlantPage],
  );

  return {
    plant,
    editPlant,
    isFailed,
    isLoading,
    isSaving,
  };
};
