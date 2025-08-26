import React from "react";

import { SetupItem } from "@/molecules";

import { useLengthUnit } from "@/hooks";

import heightIconSrc from "@/assets/diarySetup/height.svg";

import { ELengthUnit } from "@/enums";

interface IHeightProps {
  height: number;
}

export const Height: React.FC<IHeightProps> = ({ height }) => {
  const { lengthUnit } = useLengthUnit();

  return (
    <SetupItem
      size="sm"
      iconSrc={heightIconSrc}
      title={height + " " + (lengthUnit === ELengthUnit.CM ? "cm" : "inch")}
      description="Рост"
    />
  );
};
