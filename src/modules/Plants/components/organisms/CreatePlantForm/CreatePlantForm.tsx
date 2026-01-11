import React from "react";

import { useParams } from "react-router-dom";

import { PlantForm } from "../PlantForm";

import { useAppRouter } from "@/core/hooks";
import { useCreatingPlant } from "@/modules/Diary/hooks";

export const CreatePlantForm: React.FC = () => {
  const { isCreating, isCreatingFailed, createPlant } = useCreatingPlant();
  const { goToDiaryPage } = useAppRouter();
  const { diaryId } = useParams();

  const handleCancel = () => {
    if (diaryId) {
      goToDiaryPage(diaryId);
    }
  };

  return (
    <PlantForm
      isFailed={isCreatingFailed}
      isLoading={isCreating}
      onSubmit={createPlant}
      onCancel={handleCancel}
    />
  );
};
