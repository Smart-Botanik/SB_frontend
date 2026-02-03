import React from "react";

import styles from "./PlantItem.module.scss";

import type { IProduct } from "@/interfaces";

import { InfoItem } from "@/core/components/molecules";
import { plantProductPlaceholder } from "@/modules/Diary/components/templates/DiaryPageLayout/plantProductPlaceholder";

interface IPlantItemProps {
  product?: IProduct;
  plantId?: string;
  onClick?: () => void;
}

export const PlantItem: React.FC<IPlantItemProps> = ({ product, plantId, onClick }) => {
  const PlaceholderIcon = plantProductPlaceholder.Icon;
  const title = product?.name || plantProductPlaceholder.title;
  const subTitle = product?.brand?.name || plantProductPlaceholder.subTitle;
  const iconUrl = product?.avatar?.url;

  const isPlaceholder = !product;
  const itemId = plantId ? `plant-item-${plantId}` : isPlaceholder ? "plant-item-placeholder" : undefined;

  return (
    <div
      className={styles.plantItem}
      id={itemId}
      data-testid={itemId}
    >
      <InfoItem
        icon={iconUrl}
        iconSlot={
          iconUrl ? undefined : <PlaceholderIcon className={styles.placeholderIcon} aria-hidden />
        }
        title={title}
        subTitle={subTitle}
        onClick={onClick}
        style={{ cursor: "pointer" }}
      />
    </div>
  );
};
