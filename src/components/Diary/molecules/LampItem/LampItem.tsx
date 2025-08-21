import React from "react";

import { InfoItem } from "../InfoItem";

import { ELampType, EPeriod } from "@/enums";

import dnatSvg from "@/assets/dnat_lamp.svg";
import ledSvg from "@/assets/led_lamp.svg";
import fluoSvg from "@/assets/fluo_lamp.svg";

import type { ILampPreview } from "@/interfaces";
import { useProductPreview } from "../../hooks";

interface ILampItemProps {
  productId: string;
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

export const LampItem: React.FC<ILampItemProps> = ({ productId, period }) => {
  const { preview } = useProductPreview(productId);
  const lampPreview = {
    ...preview,
    props: {
      power: 120,
      type: ELampType.LED,
    },
  } as ILampPreview;
  const lampType = lampPreview.props?.type;
  const lampPower = lampPreview.props?.power;
  const periodColor = getPeriodColor(period);

  console.log("preview", lampPreview);

  return (
    <InfoItem
      icon={getIconSrc(lampType)}
      title={`${lampPreview.name} ${lampType}/${lampPower}`}
      subTitle={preview?.brand?.title || ""}
      labelText={period === EPeriod.VEGA ? "Вега" : "Цвет"}
      labelColor={periodColor}
    />
  );
};
