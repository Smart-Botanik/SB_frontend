import React from "react";

import { useParams } from "react-router-dom";

import { PlantForm } from "../PlantForm";

import type { ICreatePlantForm } from "@/interfaces";

import { useAppRouter, useCreatePlant } from "@/core/hooks";

export const CreatePlantForm: React.FC = () => {
  const { diaryId } = useParams();
  const { isCreating, isCreatingFailed, createPlant } = useCreatePlant(diaryId ?? undefined);
  const { goToDiaryPage } = useAppRouter();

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
