import React from "react";

import { InfoItem } from "@/core/components/molecules";

import type { IProduct } from "@/interfaces";
import otherSvg from "@/assets/priming/other.svg";

interface ISubstrateLabelProps {
  product: IProduct;
}

export const SubstrateLabel: React.FC<ISubstrateLabelProps> = ({ product }) => {
  return (
    <InfoItem
      icon={product.avatar.url || otherSvg}
      title={product?.name || ""}
      subTitle={product?.brand?.name || ""}
    />
  );
};
