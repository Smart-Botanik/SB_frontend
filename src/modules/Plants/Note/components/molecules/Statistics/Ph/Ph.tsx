import React from "react";

import phIconSrc from "@/assets/diarySetup/ph.svg";
import { SetupItem } from "@/core/components/molecules";

interface IPhProp {
  ph: number;
}

export const Ph: React.FC<IPhProp> = ({ ph }) => {
  return <SetupItem size="sm" iconSrc={phIconSrc} title={ph.toFixed(2) + ""} description="pH" />;
};
