import React, { useEffect, useMemo, useState } from "react";

import { useParams } from "react-router-dom";

import { Badge, Card, Flex, List, Typography } from "antd";

import styles from "./DiaryPage.module.scss";

import { useReadDiaryPlantsQuery, useUpdatePlantMutation } from "@/core/api";
import { useAppRouter } from "@/core/hooks";
import { useGetDiaryPage } from "@/core/hooks";
import { AddPlantItem, LocationCard, StagingArea } from "@/modules/Diary/components";

export const DiaryPage: React.FC = () => {
  const { diaryId } = useParams();
  const { diaryPage } = useGetDiaryPage();
  const { goToDiariesPage } = useAppRouter();
  const [activeLocationId, setActiveLocationId] = useState<string | null>(null);

  const { data: plants = [] } = useReadDiaryPlantsQuery(
    { diaryId: diaryId ?? "" },
    { skip: !diaryId }
  );

  const [updatePlant] = useUpdatePlantMutation();

  const plantsByLocationId = useMemo(() => {
    const acc: Record<string, typeof plants> = {};
    for (const plant of plants ?? []) {
      const locId = plant.current_location?.id;
      if (!locId) continue;
      (acc[locId] ||= []).push(plant);
    }
    return acc;
  }, [plants]);

  const unassignedPlants = useMemo(() => (plants ?? []).filter(p => !p.current_location), [plants]);

  const unassignedCount = unassignedPlants.length;

  const handleDropToLocation = async (plantId: string, locationId: string) => {
    await updatePlant({ documentId: plantId, current_location: locationId });
  };

  const handleDropToPool = async (plantId: string) => {
    await updatePlant({ documentId: plantId, current_location: null });
  };

  useEffect(() => {
    if (activeLocationId) return;
    const first = diaryPage?.locations?.[0]?.id;
    if (first) setActiveLocationId(first);
  }, [activeLocationId, diaryPage?.locations]);

  useEffect(() => {
    if (!diaryId) {
      goToDiariesPage();
    }
  }, [diaryId, goToDiariesPage]);

  return (
    <div className={styles.page}>
      <Flex gap={12} align="start" style={{ width: "100%" }}>
        <div style={{ width: 360, flex: "0 0 360px" }}>
          <Card
            size="small"
            title={<Typography.Text strong>Локации</Typography.Text>}
            bodyStyle={{ padding: 0 }}
            style={{ marginBottom: 12 }}
          >
            <List
              size="small"
              dataSource={diaryPage?.locations ?? []}
              renderItem={loc => {
                const count = (plantsByLocationId[loc.id] ?? []).length;
                const active = loc.id === activeLocationId;
                return (
                  <List.Item
                    style={{
                      cursor: "pointer",
                      background: active ? "rgba(22, 119, 255, 0.08)" : undefined,
                      paddingLeft: 12,
                      paddingRight: 12,
                    }}
                    onClick={() => setActiveLocationId(loc.id)}
                    actions={[<Badge key="count" count={count} showZero />]}
                  >
                    <List.Item.Meta
                      title={<Typography.Text strong={active}>{loc.name}</Typography.Text>}
                      description={<Typography.Text type="secondary">{loc.type}</Typography.Text>}
                    />
                  </List.Item>
                );
              }}
            />
          </Card>

          {diaryId && (
            <div style={{ marginBottom: 12 }}>
              <AddPlantItem diaryId={diaryId} />
            </div>
          )}

          <StagingArea plants={unassignedPlants} onDropPlant={handleDropToPool} />
        </div>

        <div style={{ flex: 1, minWidth: 320 }}>
          {diaryPage?.description && (
            <Typography.Paragraph className={styles.description}>
              {diaryPage?.description}
            </Typography.Paragraph>
          )}

          {(() => {
            const loc = (diaryPage?.locations ?? []).find(l => l.id === activeLocationId) ?? null;
            if (!loc) {
              return <Typography.Text type="secondary">Нет локаций в дневнике</Typography.Text>;
            }
            return (
              <LocationCard
                location={loc}
                plants={plantsByLocationId[loc.id] ?? []}
                onDropPlant={handleDropToLocation}
              />
            );
          })()}
        </div>
      </Flex>
    </div>
  );
};
