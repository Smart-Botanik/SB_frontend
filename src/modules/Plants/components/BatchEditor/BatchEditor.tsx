import React, { useCallback, useState } from "react";

import { Checkbox, Flex, Space } from "antd";

import type { Dayjs } from "dayjs";
import dayjs from "dayjs";

import type { IPlant } from "@/interfaces";
import { BatchPhaseChangeModal } from "../BatchPhaseChange/BatchPhaseChangeModal";
import { PlantCard } from "../PlantCard/PlantCard";

interface BatchEditorProps {
  /** Растения в Location (Diary) */
  plants: IPlant[];
  /** События по plantId для отображения фазы (опционально) */
  eventsByPlantId?: Record<string, import("@/interfaces").IPlantEvent[]>;
  eventDate?: Dayjs;
  onSuccess?: () => void;
}

/**
 * Пакетный редактор растений в Location.
 * Позволяет выбирать растения и выполнять смену фазы для всех выбранных.
 */
export const BatchEditor: React.FC<BatchEditorProps> = ({
  plants,
  eventsByPlantId = {},
  eventDate = dayjs(),
  onSuccess,
}) => {
  const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set());

  const togglePlant = useCallback((plantId: string) => {
    setSelectedIds((prev) => {
      const next = new Set(prev);
      if (next.has(plantId)) next.delete(plantId);
      else next.add(plantId);
      return next;
    });
  }, []);

  const selectAll = useCallback(() => {
    setSelectedIds(new Set(plants.map((p) => p.id)));
  }, [plants]);

  const clearSelection = useCallback(() => {
    setSelectedIds(new Set());
  }, []);

  return (
    <div>
      <Flex justify="space-between" align="center" style={{ marginBottom: 16 }}>
        <Space>
          <a onClick={selectAll}>Выбрать все</a>
          <a onClick={clearSelection}>Снять выбор</a>
        </Space>
        <BatchPhaseChangeModal
          plants={plants}
          selectedPlantIds={Array.from(selectedIds)}
          eventDate={eventDate}
          onSuccess={onSuccess}
        />
      </Flex>
      <Flex gap={12} wrap="wrap">
        {plants.map((plant) => (
          <div key={plant.id} style={{ display: "flex", alignItems: "flex-start", gap: 8 }}>
            <Checkbox
              checked={selectedIds.has(plant.id)}
              onChange={() => togglePlant(plant.id)}
            />
            <PlantCard
              plant={plant}
              events={eventsByPlantId[plant.id]}
              onClick={() => togglePlant(plant.id)}
            />
          </div>
        ))}
      </Flex>
    </div>
  );
};
