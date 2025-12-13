import React from "react";

import { SetupItem } from "@/core/components/molecules";


import heightIconSrc from "@/assets/diarySetup/height.svg";
import { ELengthUnit } from "@/core/enums";
import { useLengthUnit } from "@/core/hooks";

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
