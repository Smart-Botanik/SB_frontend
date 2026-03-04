import { useCallback } from "react";

import { useParams } from "react-router-dom";

import type { ICreatePlantForm } from "@/interfaces";

import { useUpdatePlantMutation } from "@/core/api";
import { useAppRouter, usePlant } from "@/core/hooks";

export const useEditPlant = (plantId?: string) => {
  const { diaryId } = useParams();
  const { plant, isLoading } = usePlant();
  const [updatePlant, { isLoading: isSaving, isError: isFailed }] = useUpdatePlantMutation();
  const { goToPlantPage } = useAppRouter();

  const editPlant = useCallback(
    (plantForm: ICreatePlantForm) => {
      console.log(plantForm);
      if (!plantId) {
        return;
      }

      updatePlant({
        documentId: plantId,
        diary: diaryId,
        title: plantForm.title,
        product: plantForm.product?.id,
        location: plantForm.location?.id,
        light_cycle: plantForm.light_cycle,
        startedAt: plantForm.startedAt,
        potType: plantForm.potType,
        potSize: plantForm.potSize,
        period: plantForm.period,
        periodDays: plantForm.periodDays,
      }).then(() => {
        if (diaryId && plantId) {
          goToPlantPage(diaryId, plantId);
        }
      });
    },
    [plantId, diaryId, updatePlant, goToPlantPage]
  );

  return {
    plant,
    editPlant,
    isFailed,
    isLoading,
    isSaving,
  };
};
