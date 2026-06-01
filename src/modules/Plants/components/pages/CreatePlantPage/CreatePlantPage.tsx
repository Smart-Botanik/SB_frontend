import React, { useCallback } from "react";

import { observer } from "mobx-react-lite";
import { useParams, useNavigate } from "react-router-dom";

import { PlantForm } from "../../../forms/PlantForm/PlantForm";

import type { ICreatePlantForm } from "@/interfaces";

import { useCreatePlant } from "@/core/hooks";
import { routes } from "@/core/routing/routes";

export const CreatePlantPage: React.FC = observer(() => {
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
    current_location: undefined,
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
      <PlantForm initialValues={initialValues} onSubmit={handleSubmit} isLoading={isCreating} />
    </div>
  );
});
