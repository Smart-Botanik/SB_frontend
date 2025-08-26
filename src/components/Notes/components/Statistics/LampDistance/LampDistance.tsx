import React from "react";

import { useLengthUnit } from "@/hooks";
import { SetupItem } from "@/molecules";

import lampDistanceIconSrc from "@/assets/diarySetup/lamp_distance.svg";
import { ELengthUnit } from "@/enums";

interface ILampDistanceProps {
  distance: number;
}
export const LampDistance: React.FC<ILampDistanceProps> = ({ distance }) => {
  const { lengthUnit } = useLengthUnit();

  return (
    <SetupItem
      size="sm"
      iconSrc={lampDistanceIconSrc}
      title={distance + " " + (lengthUnit === ELengthUnit.CM ? "cm" : "inch")}
      description="Расстояние лампа -> куст"
    />
  );
};
