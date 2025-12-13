import React from "react";

import { InfoItem } from "@/core/components/molecules";

import indoorIcon from "@/assets/indoor.svg";
import { EGrowingType } from "@/core/enums";


const getGrowingTypeIcon = (growingType: EGrowingType) => {
  if (growingType === EGrowingType.INDOOR) {
    return indoorIcon;
  }

  return indoorIcon;
};

const getGrowingTypeTranslation = (growingType: EGrowingType) => {
  if (growingType === EGrowingType.INDOOR) {
    return "В помещении";
  }

  if (growingType === EGrowingType.OUTDOOR) {
    return "На улице";
  }

  if (growingType === EGrowingType.GREENHOUSE) {
    return "Greenhouse";
  }

  return "В помещении";
};

interface GrowingTypeItemProps {
  growingType: EGrowingType;
}

export const GrowingTypeItem: React.FC<GrowingTypeItemProps> = ({
  growingType,
}) => {
  return (
    <InfoItem
      icon={getGrowingTypeIcon(growingType)}
      title="Тип помещения"
      subTitle={getGrowingTypeTranslation(growingType)}
    />
  );
};
