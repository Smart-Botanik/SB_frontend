import React, { useCallback, useMemo } from "react";

import { Card, Flex, Typography } from "antd";

import type { IPlantPreview } from "@/interfaces";
import { PlantUnitCard } from "@/modules/Diary/components";

interface StagingAreaProps {
  plants: IPlantPreview[];
  title?: string;
  onDropPlant?: (plantId: string) => void | Promise<void>;
}

export const StagingArea: React.FC<StagingAreaProps> = ({
  plants,
  title = "Пул ожидания",
  onDropPlant,
}) => {
  const unassigned = useMemo(() => (plants ?? []).filter(p => !p.current_location), [plants]);

  const grouped = useMemo(() => {
    type StrainGroup = {
      strainLabel: string;
      count: number;
      sample: IPlantPreview;
    };

    type BatchGroup = {
      batchId: string;
      batchCode?: number;
      batchTitle?: string;
      strainGroups: StrainGroup[];
      total: number;
    };

    const batches = new Map<string, { meta: BatchGroup; strains: Map<string, StrainGroup> }>();

    for (const p of unassigned) {
      const batchId = p.batch?.id ?? "__no_batch__";
      const strainLabel = p.product?.name || p.title || "Без сорта";

      let entry = batches.get(batchId);
      if (!entry) {
        const meta: BatchGroup = {
          batchId,
          batchCode: p.batch?.code,
          batchTitle: p.batch?.title,
          strainGroups: [],
          total: 0,
        };
        entry = { meta, strains: new Map() };
        batches.set(batchId, entry);
      }

      entry.meta.total += 1;

      const existing = entry.strains.get(strainLabel);
      if (existing) {
        existing.count += 1;
      } else {
        entry.strains.set(strainLabel, { strainLabel, count: 1, sample: p });
      }
    }

    const result: BatchGroup[] = [];
    for (const { meta, strains } of batches.values()) {
      meta.strainGroups = Array.from(strains.values()).sort((a, b) => b.count - a.count);
      result.push(meta);
    }

    const byCode = (a: BatchGroup, b: BatchGroup) => {
      if (a.batchId === "__no_batch__") return 1;
      if (b.batchId === "__no_batch__") return -1;
      const ac = a.batchCode ?? Number.POSITIVE_INFINITY;
      const bc = b.batchCode ?? Number.POSITIVE_INFINITY;
      if (ac !== bc) return ac - bc;
      return (a.batchTitle ?? "").localeCompare(b.batchTitle ?? "");
    };

    return result.sort(byCode);
  }, [unassigned]);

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
      await onDropPlant(plantId);
    },
    [onDropPlant]
  );

  return (
    <Card
      size="small"
      title={
        <Flex justify="space-between" align="center">
          <Typography.Text strong>{title}</Typography.Text>
          <Typography.Text type="secondary" style={{ fontSize: 12 }}>
            {unassigned.length}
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
          border: onDropPlant ? "1px dashed rgba(0,0,0,0.25)" : undefined,
          borderRadius: 8,
          padding: 8,
          minHeight: 72,
        }}
      >
        {unassigned.length === 0 ? (
          <Typography.Text type="secondary" style={{ fontSize: 12 }}>
            Перетащи растение сюда, чтобы снять с локации
          </Typography.Text>
        ) : (
          <Flex vertical gap={12}>
            {grouped.map(batch => {
              const header =
                batch.batchId === "__no_batch__"
                  ? "Без партии"
                  : batch.batchCode
                    ? `Batch #${batch.batchCode}: ${batch.batchTitle ?? ""}`.trim()
                    : `Batch: ${batch.batchTitle ?? ""}`.trim();

              return (
                <div key={batch.batchId}>
                  <Flex justify="space-between" align="center" style={{ marginBottom: 8 }}>
                    <Typography.Text strong>{header}</Typography.Text>
                    <Typography.Text type="secondary" style={{ fontSize: 12 }}>
                      {batch.total}
                    </Typography.Text>
                  </Flex>

                  <Flex vertical gap={8}>
                    {batch.strainGroups.map(group => {
                      const label = `${group.strainLabel} x${group.count}`;
                      const p = group.sample;
                      return (
                        <div
                          key={`${batch.batchId}::${group.strainLabel}`}
                          draggable
                          onDragStart={e => {
                            e.dataTransfer.setData("text/plantId", p.id);
                            e.dataTransfer.setData("text/plain", p.id);
                            e.dataTransfer.effectAllowed = "move";
                          }}
                        >
                          <PlantUnitCard
                            plant={{
                              ...p,
                              title: label,
                            }}
                          />
                        </div>
                      );
                    })}
                  </Flex>
                </div>
              );
            })}
          </Flex>
        )}
      </div>
    </Card>
  );
};
