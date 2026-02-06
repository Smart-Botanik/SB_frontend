import React from "react";

import { useParams } from "react-router-dom";

import { PlantForm } from "../PlantForm";

import { useAppRouter } from "@/core/hooks";
import { useCreatePlant } from "@/modules/Plants/hooks";
import type { ICreatePlantForm } from "@/interfaces";

export const CreatePlantForm: React.FC = () => {
  const { isCreating, isCreatingFailed, createPlant } = useCreatePlant();
  const { goToDiaryPage } = useAppRouter();
  const { diaryId } = useParams();

  const handleCancel = () => {
    if (diaryId) {
      goToDiaryPage(diaryId);
    }
  };

  const handleSubmit = (values: ICreatePlantForm) => {
    createPlant(values).then(() => {
      if (diaryId) {
        goToDiaryPage(diaryId);
      }
    });
  };

  return (
    <PlantForm
      isFailed={isCreatingFailed}
      isLoading={isCreating}
      onSubmit={handleSubmit}
      onCancel={handleCancel}
    />
  );
};
