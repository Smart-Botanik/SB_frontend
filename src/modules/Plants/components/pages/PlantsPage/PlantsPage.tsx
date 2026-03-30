import React from "react";

import { Card, Flex, Typography } from "antd";

import type { IPlantPreview } from "@/interfaces";

import { useReadPlantsQuery } from "@/core/api";


export const PlantsPage: React.FC = () => {
  const { data: plants = [], isLoading } = useReadPlantsQuery();

  return (
    <div style={{ padding: 24 }}>
      {isLoading ? (
        <Typography.Text>Загрузка...</Typography.Text>
      ) : plants.length === 0 ? (
        <Typography.Text type="secondary">Растения не найдены</Typography.Text>
      ) : (
        <Flex vertical gap={18}>
          {plants.map((plant: IPlantPreview) => (
            <Card key={plant.id} bodyStyle={{ padding: "8px" }} style={{ width: "100%" }}>
              <Typography.Text strong>
                {plant.title ?? plant.product?.name ?? "Растение"}
              </Typography.Text>
              {plant.current_location ? (
                <div style={{ marginTop: 4 }}>
                  <Typography.Text type="secondary">
                    Место: {plant.current_location.name}
                  </Typography.Text>
                </div>
              ) : null}
            </Card>
          ))}
        </Flex>
      )}
    </div>
  );
};
