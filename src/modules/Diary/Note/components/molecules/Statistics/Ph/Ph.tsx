import React from "react";

import { SetupItem } from "@/core/components/molecules";

import phIconSrc from "@/assets/diarySetup/ph.svg";

interface IPhProp {
  pH: number;
}

export const Ph: React.FC<IPhProp> = ({ pH }) => {
  return (
    <SetupItem
      size="sm"
      iconSrc={phIconSrc}
      title={pH.toFixed(2) + ""}
      description="pH"
    />
  );
};
