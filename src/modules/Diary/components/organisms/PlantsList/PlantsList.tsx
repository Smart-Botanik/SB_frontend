import React from "react";

import { PlusOutlined } from "@ant-design/icons";
import { Grid, Skeleton } from "antd";

import { CreatePlantCard } from "./CreatePlantCard";
import { PlantCard } from "./PlantCard";
import styles from "./PlantsList.module.scss";

import type { IPlant } from "@/interfaces";

interface IPlantsListProps {
  plants: IPlant[];
  diaryId: string;
  isLoading?: boolean;
}

const { useBreakpoint } = Grid;

export const PlantsList: React.FC<IPlantsListProps> = ({ plants, diaryId, isLoading }) => {
  const screens = useBreakpoint();
  const columnCount = screens.xl ? 4 : screens.lg ? 3 : screens.md ? 2 : 1;

  if (isLoading) {
    return (
      <div className={styles.plantsGrid}>
        {Array.from({ length: 4 }).map((_, index) => (
          <Skeleton.Node key={index} active style={{ width: "100%", height: 200 }} />
        ))}
      </div>
    );
  }

  return (
    <div className={styles.plantsGrid}>
      {plants &&
        plants.length > 0 &&
        plants.map(plant => <PlantCard key={plant.id} plant={plant} diaryId={diaryId} />)}
      <CreatePlantCard diaryId={diaryId} />
    </div>
  );
};
