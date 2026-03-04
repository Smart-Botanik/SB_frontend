import React from "react";

import { Card } from "antd";

import type { IPlant, IPlantEvent } from "@/interfaces";
import { PhaseDisplay } from "../PhaseDisplay/PhaseDisplay";

interface PlantCardProps {
  plant: IPlant;
  events?: IPlantEvent[];
  onClick?: () => void;
}

/**
 * Карточка растения с отображением текущей фазы и счётчика дней.
 */
export const PlantCard: React.FC<PlantCardProps> = ({
  plant,
  events = [],
  onClick,
}) => {
  return (
    <Card
      title={plant.title ?? plant.product?.name ?? "Растение"}
      size="small"
      onClick={onClick}
      style={onClick ? { cursor: "pointer" } : undefined}
    >
      {plant.location && (
        <div style={{ fontSize: 12, marginBottom: 4 }}>
          Место: {plant.location.name}
        </div>
      )}
      <PhaseDisplay
        events={events}
        currentPhaseFromPlant={plant.current_phase}
        compact
      />
    </Card>
  );
};
