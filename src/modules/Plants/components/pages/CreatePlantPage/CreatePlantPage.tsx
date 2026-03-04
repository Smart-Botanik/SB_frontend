import React, { useCallback } from "react";

import { useParams, useNavigate } from "react-router-dom";

import { useCreatePlant } from "@/core/hooks";
import { routes } from "@/core/routing/routes";
import { PlantForm } from "../../../forms/PlantForm/PlantForm";
import type { ICreatePlantForm } from "@/interfaces";

export const CreatePlantPage: React.FC = () => {
  const { diaryId } = useParams();
  const navigate = useNavigate();
  const { createPlant, isCreating } = useCreatePlant(diaryId);

  const initialValues: ICreatePlantForm = {
    title: "",
    description: undefined,
    startedAt: undefined,
    potType: undefined,
    potSize: undefined,
    period: undefined,
    periodDays: undefined,
    product: undefined,
    location: undefined,
    light_cycle: undefined,
  };

  const handleSubmit = useCallback(
    async (values: ICreatePlantForm) => {
      if (!diaryId) return;
      const plant = await createPlant(values);
      if (plant?.id) {
        navigate(routes.plant(diaryId, plant.id));
      }
    },
    [diaryId, createPlant, navigate]
  );

  if (!diaryId) {
    return null;
  }

  return (
    <div style={{ padding: 24 }}>
      <PlantForm
        initialValues={initialValues}
        onSubmit={handleSubmit}
        isLoading={isCreating}
      />
    </div>
  );
};
