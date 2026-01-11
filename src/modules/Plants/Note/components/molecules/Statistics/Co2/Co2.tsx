import React from "react";

import { SetupItem } from "@/core/components/molecules";

import co2IconSrc from "@/assets/diarySetup/co2.svg";

interface ICo2Props {
  co2: number;
}

export const Co2: React.FC<ICo2Props> = ({ co2 }) => {
  return (
    <SetupItem
      size="sm"
      iconSrc={co2IconSrc}
      title={`${co2} PPM`}
      description="Уровень СО2"
    />
  );
};
