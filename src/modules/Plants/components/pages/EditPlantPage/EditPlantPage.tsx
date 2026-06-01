import React, { useCallback, useMemo } from "react";

import { observer } from "mobx-react-lite";

import { PlantForm } from "../../../forms/PlantForm/PlantForm";

import type { ICreatePlantForm } from "@/interfaces";

import { useEditPlant } from "@/core/hooks";

export const EditPlantPage: React.FC = observer(() => {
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
            current_location: plant.current_location,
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
            current_location: undefined,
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
});
