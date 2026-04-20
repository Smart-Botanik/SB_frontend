import React from "react";

import type { IPlantPreview } from "@/interfaces";

import { PlantItem } from "@/modules/Diary/components";

interface PlantUnitCardProps {
  plant: IPlantPreview;
  onClick?: () => void;
}

export const PlantUnitCard: React.FC<PlantUnitCardProps> = ({ plant, onClick }) => {
  return (
    <PlantItem
      plantId={plant.id}
      title={plant.title}
      product={plant.product}
      onClick={onClick}
    />
  );
};
