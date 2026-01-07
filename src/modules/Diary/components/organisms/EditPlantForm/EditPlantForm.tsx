import React from "react";

import { useParams } from "react-router-dom";

import { PlantForm } from "../PlantForm";

import { useAppRouter } from "@/core/hooks";
import { useEditPlant } from "@/modules/Diary/hooks";

export const EditPlantForm: React.FC = () => {
  const { diaryId, plantId } = useParams();
  const { plant, editPlant, isFailed, isLoading, isSaving } = useEditPlant(plantId);
  const { goToPlantPage } = useAppRouter();

  const handleCancel = () => {
    if (diaryId && plantId) {
      goToPlantPage(diaryId, plantId);
    }
  };

  if (!plant && isLoading) {
    return null;
  }

  if (!plant) {
    return null;
  }

  return (
    <PlantForm
      plant={plant}
      isFailed={isFailed}
      isLoading={isLoading || isSaving}
      onSubmit={editPlant}
      onCancel={handleCancel}
    />
  );
};
