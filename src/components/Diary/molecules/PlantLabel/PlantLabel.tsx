import React from "react";
import { Skeleton } from "antd";

import { InfoItem } from "../InfoItem";

import { useProductPreview } from "../../hooks";

interface IPlantsLabelsProps {
  plantId: string;
}

export const PlantLabel: React.FC<IPlantsLabelsProps> = ({ plantId }) => {
  const { preview } = useProductPreview(plantId);

  return !preview ? (
    <Skeleton.Avatar active size="large" shape="circle" />
  ) : (
    <InfoItem
      icon={preview!.brand.avatar}
      title={preview!.name}
      titleLink="#"
      subTitle={preview!.brand.title}
      subTitleLink="#"
    />
  );
};
