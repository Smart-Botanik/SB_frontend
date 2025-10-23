import React from "react";

import { InfoItem } from "@/molecules";

import { useProductPreview } from "../../../hooks";

import type { ILampPreview, IProduct } from "@/interfaces";

import dnatSvg from "@/assets/dnat_lamp.svg";
import fluoSvg from "@/assets/fluo_lamp.svg";
import ledSvg from "@/assets/led_lamp.svg";
import { ELampType, EPeriod } from "@/enums";

interface ILampItemProps {
  product: IProduct;
  period: EPeriod;
}

const getIconSrc = (lampType?: ELampType) => {
  if (lampType === ELampType.DNAT) {
    return dnatSvg;
  }

  if (lampType === ELampType.LED) {
    return ledSvg;
  }

  return fluoSvg;
};

const getPeriodColor = (period: EPeriod) => {
  if (period === EPeriod.VEGA) {
    return "green";
  }

  if (period === EPeriod.BLOOM) {
    return "red";
  }
};

export const LampItem: React.FC<ILampItemProps> = ({ product, period }) => {
  const lampPreview = {
    ...product,
    props: {
      power: 120,
      type: ELampType.LED,
    },
  } as ILampPreview;
  const lampType = lampPreview.props?.type;
  const lampPower = lampPreview.props?.power;
  const periodColor = getPeriodColor(period);

  return (
    <InfoItem
      icon={getIconSrc(lampType)}
      title={`${lampPreview.name} ${lampType}/${lampPower}`}
      subTitle={product?.brand?.name || ""}
      labelText={period === EPeriod.VEGA ? "Вега" : "Цвет"}
      labelColor={periodColor}
    />
  );
};
