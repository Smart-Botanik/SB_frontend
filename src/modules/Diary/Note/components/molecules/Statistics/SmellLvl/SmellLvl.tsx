import React from "react";

import { SetupItem } from "@/core/components/molecules";

import smellLevelIconSrc from "@/assets/diarySetup/smell_level.svg";

const getSmellLevelTitle = (smellLevel: "0" | "1" | "2") => {
  if (smellLevel === "0") {
    return "Слабый";
  }

  if (smellLevel === "2") {
    return "Сильный";
  }

  return "Нормальный";
};

interface ISmellLvlProps {
  smell: "0" | "1" | "2";
}

export const SmellLvl: React.FC<ISmellLvlProps> = ({ smell }) => {
  return (
    <SetupItem
      size="sm"
      iconSrc={smellLevelIconSrc}
      title={getSmellLevelTitle(smell)}
      description="Запах"
    />
  );
};
