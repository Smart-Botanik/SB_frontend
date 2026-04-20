import React from "react";

import { Tooltip } from "antd";

import type { IProduct } from "@/interfaces";

import dnatSvg from "@/assets/dnat_lamp.svg";
import fluoSvg from "@/assets/fluo_lamp.svg";
import ledSvg from "@/assets/led_lamp.svg";
import { InfoItem } from "@/core/components/molecules";
import { ELampType, EPeriod } from "@/core/enums";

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

const getPeriodTooltipText = (period: EPeriod) => {
  if (period === EPeriod.VEGA) {
    return "Лампы для вегетации";
  }

  return "Лампы для цветения";
};

export const LampItem: React.FC<ILampItemProps> = ({ product, period }) => {
  const lampPreview = {
    ...product,
    props: {
      power: 120,
      type: ELampType.LED,
    },
  };
  const lampType = lampPreview.props?.type;
  const lampPower = lampPreview.props?.power;
  const periodColor = getPeriodColor(period);
  const periodTooltipText = getPeriodTooltipText(period);

  return (
    <Tooltip title={periodTooltipText}>
      <div>
        <InfoItem
          icon={getIconSrc(lampType)}
          title={`${lampPreview.name} ${lampType}/${lampPower}`}
          subTitle={product?.brand?.name || ""}
          labelText={period === EPeriod.VEGA ? "Вега" : "Цвет"}
          labelColor={periodColor}
        />
      </div>
    </Tooltip>
  );
};
