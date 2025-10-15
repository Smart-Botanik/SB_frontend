import React from "react";

import { Skeleton } from "antd";

import { InfoItem } from "@/molecules";


import { useProductPreview } from "../../../hooks";

import conditionerSvg from "@/assets/air_conditioner.svg";
import filterSvg from "@/assets/air_filter.svg";
import nutrientSvgMock from "@/assets/nutrientAvatars/Simplex.png";
import seedSvgMock from "@/assets/seedBankAvatars/710 Genetics.png";
import defaultSvg from "@/assets/seedBankAvatars/Seedism.png";
import ventilationSvg from "@/assets/ventilation_fan.svg";
import { EProductCategory } from "@/enums";

interface IProductLabelProps {
  productId: string;
  productCategory: EProductCategory;
}

const getDefaultIcon = (productCategory: EProductCategory) => {
  if (productCategory === EProductCategory.SEED) {
    return seedSvgMock;
  }

  if (productCategory === EProductCategory.NUTRIENT) {
    return nutrientSvgMock;
  }

  if (productCategory === EProductCategory.CONDITIONER) {
    return conditionerSvg;
  }

  if (productCategory === EProductCategory.FILTER) {
    return filterSvg;
  }

  if (productCategory === EProductCategory.VENTILATION) {
    return ventilationSvg;
  }

  return defaultSvg;
};

export const ProductLabel: React.FC<IProductLabelProps> = ({
  productCategory,
  productId,
}) => {
  const { preview } = useProductPreview(productId);

  return !preview ? (
    <Skeleton.Avatar active size="large" shape="circle" />
  ) : (
    <InfoItem
      icon={preview?.brand?.avatar || getDefaultIcon(productCategory)}
      title={preview!.name}
      subTitle={preview?.brand?.title || ""}
    />
  );
};
