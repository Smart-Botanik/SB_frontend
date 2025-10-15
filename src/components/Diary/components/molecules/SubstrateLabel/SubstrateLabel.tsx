import React from "react";

import { Skeleton } from "antd";

import { InfoItem } from "@/molecules";


import { useProductPreview } from "../../../hooks";

import type { ISubstratePreview } from "@/interfaces";

import cocoSvg from "@/assets/priming/coco.svg";
import mineralWoolSvg from "@/assets/priming/mineral_wool.svg";
import otherSvg from "@/assets/priming/other.svg";
import perliteSvg from "@/assets/priming/perlite.svg";
import soilSvg from "@/assets/priming/soil.svg";
import vermiculiteSvg from "@/assets/priming/Vermiculite.svg";
import { ESoilType } from "@/enums";


interface ISubstrateLabelProps {
  productId: string;
  // soilType: ESoilType;
}

const substrateIcon = {
  [ESoilType.PERLITE]: perliteSvg,
  [ESoilType.COCO]: cocoSvg,
  [ESoilType.OTHER]: otherSvg,
  [ESoilType.SOIL]: soilSvg,
  [ESoilType.MINERALWOOL]: mineralWoolSvg,
  [ESoilType.VERMICULITE]: vermiculiteSvg,
};

const substratesTranslation = {
  [ESoilType.PERLITE]: "Perlite",
  [ESoilType.COCO]: "Coco Coir",
  [ESoilType.OTHER]: "Other",
  [ESoilType.SOIL]: "Soil",
  [ESoilType.MINERALWOOL]: "Mineral Wool",
  [ESoilType.VERMICULITE]: "Vermiculite",
};

export const SubstrateLabel: React.FC<ISubstrateLabelProps> = ({
  productId,
}) => {
  const { preview } = useProductPreview(productId);
  const substratePreview = {
    ...preview,
    props: {
      type: ESoilType.COCO,
    },
  } as ISubstratePreview;

  return !preview ? (
    <Skeleton.Avatar active size="large" shape="circle" />
  ) : (
    <InfoItem
      icon={substrateIcon[substratePreview?.props?.type || ESoilType.OTHER]}
      title={preview!.name}
      subTitle={preview?.brand?.title || ""}
    />
  );
};
