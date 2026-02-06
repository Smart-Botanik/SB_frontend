import React from "react";

import styles from "./PlantItem.module.scss";

import type { IProduct } from "@/interfaces";

import { InfoItem } from "@/core/components/molecules";
import { plantProductPlaceholder } from "@/core/constants";

interface IPlantItemProps {
  title?: string;
  product?: IProduct;
  plantId?: string;
  onClick?: () => void;
}

export const PlantItem: React.FC<IPlantItemProps> = ({ title, product, plantId, onClick }) => {
  const PlaceholderIcon = plantProductPlaceholder.Icon;
  const infoItemTitle = title || product?.name || plantProductPlaceholder.title;
  const subTitle = product?.name + " / " + product?.brand?.name;
  const iconUrl = product?.avatar?.url;

  const isPlaceholder = !product;
  const itemId = plantId
    ? `plant-item-${plantId}`
    : isPlaceholder
      ? "plant-item-placeholder"
      : undefined;

  return (
    <div className={styles.plantItem} id={itemId} data-testid={itemId}>
      <InfoItem
        icon={iconUrl}
        iconSlot={
          iconUrl ? undefined : <PlaceholderIcon className={styles.placeholderIcon} aria-hidden />
        }
        title={infoItemTitle}
        subTitle={subTitle}
        onClick={onClick}
        style={{ cursor: "pointer" }}
      />
    </div>
  );
};
