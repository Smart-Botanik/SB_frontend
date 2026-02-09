import React from "react";

import styles from "./PlantItem.module.scss";

import type { IProduct } from "@/interfaces";

import { InfoItem } from "@/core/components/molecules";
import { plantProductPlaceholder } from "@/core/constants";

interface IPlantItemProps {
  title?: string;
  product?: IProduct;
  plantId?: string;
  href?: string;
  onClick?: () => void;
}

export const PlantItem: React.FC<IPlantItemProps> = ({
  title,
  product,
  plantId,
  href,
  onClick,
}) => {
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

  const infoItem = (
    <InfoItem
      icon={iconUrl}
      iconSlot={
        iconUrl ? undefined : <PlaceholderIcon className={styles.placeholderIcon} aria-hidden />
      }
      title={infoItemTitle}
      subTitle={subTitle}
      onClick={href ? undefined : onClick}
      style={onClick || href ? { cursor: "pointer" } : undefined}
    />
  );

  if (href) {
    const handleLinkClick: React.MouseEventHandler<HTMLAnchorElement> | undefined = onClick
      ? event => {
          if (
            event.defaultPrevented ||
            event.button !== 0 ||
            event.metaKey ||
            event.altKey ||
            event.ctrlKey ||
            event.shiftKey
          ) {
            return;
          }
          event.preventDefault();
          onClick();
        }
      : undefined;

    return (
      <a
        className={styles.plantItem}
        href={href}
        id={itemId}
        data-testid={itemId}
        onClick={handleLinkClick}
      >
        {infoItem}
      </a>
    );
  }

  return (
    <div className={styles.plantItem} id={itemId} data-testid={itemId}>
      {infoItem}
    </div>
  );
};
