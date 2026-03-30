import React, { useCallback, useMemo } from "react";

import { Card, Flex, Typography } from "antd";

import type { ILocation, IPlantPreview } from "@/interfaces";

import { PlantUnitCard } from "@/modules/Diary/components";

interface LocationCardProps {
  location: ILocation;
  plants: IPlantPreview[];
  onPlantClick?: (plantId: string) => void;
  onDropPlant?: (plantId: string, locationId: string) => void | Promise<void>;
}

export const LocationCard: React.FC<LocationCardProps> = ({
  location,
  plants,
  onPlantClick,
  onDropPlant,
}) => {
  const capacity = location.capacity ?? 0;
  const occupied = location.occupied_slots ?? plants.length;

  const occupancyLabel = useMemo(() => {
    if (!capacity) return `${occupied}`;
    return `${occupied}/${capacity}`;
  }, [capacity, occupied]);

  const handleDragOver = useCallback(
    (e: React.DragEvent) => {
      if (!onDropPlant) return;
      e.preventDefault();
      e.dataTransfer.dropEffect = "move";
    },
    [onDropPlant]
  );

  const handleDrop = useCallback(
    async (e: React.DragEvent) => {
      if (!onDropPlant) return;
      e.preventDefault();
      const plantId =
        e.dataTransfer.getData("text/plantId") || e.dataTransfer.getData("text/plain");
      if (!plantId) return;
      await onDropPlant(plantId, location.id);
    },
    [location.id, onDropPlant]
  );

  return (
    <Card
      size="small"
      title={
        <Flex justify="space-between" align="center">
          <Typography.Text strong>{location.name}</Typography.Text>
          <Typography.Text type="secondary" style={{ fontSize: 12 }}>
            {occupancyLabel} slots
          </Typography.Text>
        </Flex>
      }
      bodyStyle={{ padding: 12 }}
      style={{ minWidth: 280 }}
    >
      <div
        onDragOver={handleDragOver}
        onDrop={handleDrop}
        style={{
          border: onDropPlant ? "1px dashed rgba(0,0,0,0.25)" : "1px solid rgba(0,0,0,0.06)",
          borderRadius: 8,
          padding: 8,
          minHeight: 72,
          background: "rgba(0,0,0,0.02)",
        }}
      >
        {plants.length === 0 ? (
          <Typography.Text type="secondary" style={{ fontSize: 12 }}>
            Перетащи растение сюда
          </Typography.Text>
        ) : (
          <Flex vertical gap={8}>
            {plants.map(p => (
              <div
                key={p.id}
                draggable
                onDragStart={e => {
                  e.dataTransfer.setData("text/plantId", p.id);
                  e.dataTransfer.setData("text/plain", p.id);
                  e.dataTransfer.effectAllowed = "move";
                }}
              >
                <PlantUnitCard
                  plant={p}
                  onClick={onPlantClick ? () => onPlantClick(p.id) : undefined}
                />
              </div>
            ))}
          </Flex>
        )}
      </div>
    </Card>
  );
};
