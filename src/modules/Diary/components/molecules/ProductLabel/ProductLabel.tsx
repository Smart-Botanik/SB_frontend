import React from "react";

import { Skeleton } from "antd";

import { InfoItem } from "@/core/components/molecules";

import { useProductPreview } from "@/modules/Diary/hooks";

import type { IProduct } from "@/interfaces";

import conditionerSvg from "@/assets/air_conditioner.svg";
import filterSvg from "@/assets/air_filter.svg";
import nutrientSvgMock from "@/assets/nutrientAvatars/Simplex.png";
import seedSvgMock from "@/assets/seedBankAvatars/710 Genetics.png";
import defaultSvg from "@/assets/seedBankAvatars/Seedism.png";
import ventilationSvg from "@/assets/ventilation_fan.svg";
import { EProductCategory } from "@/core/enums";

interface IProductLabelProps {
  product: IProduct;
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

export const ProductLabel: React.FC<IProductLabelProps> = ({ product }) => {
  console.log("product", product);
  return (
    <InfoItem
      icon={product?.brand?.avatar?.url || getDefaultIcon(product.category)}
      title={product.name}
      subTitle={product?.brand?.name || ""}
    />
  );
};
