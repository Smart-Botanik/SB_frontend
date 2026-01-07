import React from "react";

import styles from "./PlantItem.module.scss";

import type { IPlant } from "@/interfaces";

import { InfoItem } from "@/core/components/molecules";
import { useAppRouter } from "@/core/hooks";

interface IPlantItemProps {
  plant: IPlant;
  diaryId: string;
}

export const PlantItem: React.FC<IPlantItemProps> = ({ plant, diaryId }) => {
  const { goToPlantPage } = useAppRouter();

  const handleClick = () => {
    goToPlantPage(diaryId, plant.id);
  };

  return (
    <div className={styles.plantItem}>
      <InfoItem
        icon={plant.product?.avatar?.url}
        title={plant.title || plant.product?.name || "Растение"}
        subTitle={plant.product?.brand?.name || ""}
        onClick={handleClick}
        style={{ cursor: "pointer" }}
      />
    </div>
  );
};
