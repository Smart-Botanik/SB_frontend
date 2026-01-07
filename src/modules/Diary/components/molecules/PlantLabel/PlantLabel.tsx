import React from "react";

import { Skeleton } from "antd";

import { InfoItem } from "@/core/components/molecules";

import { useProductPreview } from "@/modules/Diary/hooks";

interface IPlantProps {
  plantId: string;
}

export const Plant: React.FC<IPlantProps> = ({ plantId }) => {
  const { preview } = useProductPreview(plantId);

  return !preview ? (
    <Skeleton.Avatar active size="large" shape="circle" />
  ) : (
    <InfoItem
      icon={preview!.brand.avatar.url}
      title={preview!.name}
      titleLink="#"
      subTitle={preview!.brand.name}
      subTitleLink="#"
    />
  );
};
