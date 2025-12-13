import React from "react";

import { InfoItem } from "@/core/components/molecules";

import cocoSvg from "@/assets/priming/coco.svg";
import mineralWoolSvg from "@/assets/priming/mineral_wool.svg";
import otherSvg from "@/assets/priming/other.svg";
import perliteSvg from "@/assets/priming/perlite.svg";
import soilSvg from "@/assets/priming/soil.svg";
import vermiculiteSvg from "@/assets/priming/Vermiculite.svg";
import { ESoilType } from "@/core/enums";

interface ISoilItemProps {
  percents: number;
  soilType: ESoilType;
}

const soilIcon = {
  [ESoilType.PERLITE]: perliteSvg,
  [ESoilType.COCO]: cocoSvg,
  [ESoilType.OTHER]: otherSvg,
  [ESoilType.SOIL]: soilSvg,
  [ESoilType.MINERALWOOL]: mineralWoolSvg,
  [ESoilType.VERMICULITE]: vermiculiteSvg,
};

const soilTranslation = {
  [ESoilType.PERLITE]: "Perlite",
  [ESoilType.COCO]: "Coco Coir",
  [ESoilType.OTHER]: "Other",
  [ESoilType.SOIL]: "Soil",
  [ESoilType.MINERALWOOL]: "Mineral Wool",
  [ESoilType.VERMICULITE]: "Vermiculite",
};

export const SoilItem: React.FC<ISoilItemProps> = ({ percents, soilType }) => {
  return (
    <InfoItem
      icon={soilIcon[soilType]}
      title={soilTranslation[soilType]}
      subTitle="Грунт"
      infoLabelText={percents + "%"}
    />
  );
};
