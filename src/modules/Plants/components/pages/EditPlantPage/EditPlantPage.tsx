import React, { useCallback, useMemo } from "react";

import { useEditPlant } from "@/core/hooks";
import { PlantForm } from "../../../forms/PlantForm/PlantForm";
import type { ICreatePlantForm } from "@/interfaces";

export const EditPlantPage: React.FC = () => {
  const { plant, editPlant, isLoading, isSaving } = useEditPlant();

  const initialValues = useMemo<ICreatePlantForm>(
    () =>
      plant
        ? {
            title: plant.title,
            description: plant.description,
            startedAt: plant.startedAt,
            potType: plant.potType,
            potSize: plant.potSize,
            period: plant.period,
            periodDays: plant.periodDays,
            product: plant.product,
            location: plant.location,
            light_cycle: plant.light_cycle,
          }
        : {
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
          },
    [plant]
  );

  const handleSubmit = useCallback((values: ICreatePlantForm) => editPlant(values), [editPlant]);

  if (isLoading || !plant) {
    return <div style={{ padding: 24 }}>Загрузка...</div>;
  }

  return (
    <div style={{ padding: 24 }}>
      <PlantForm initialValues={initialValues} onSubmit={handleSubmit} isLoading={isSaving} />
    </div>
  );
};
