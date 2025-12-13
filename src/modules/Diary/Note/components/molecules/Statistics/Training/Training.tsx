import React from "react";

import { SetupItem } from "@/core/components/molecules";

import twelveIconSvg from "@/assets/12-12_technique.svg";
import defolitationIconSvg from "@/assets/defoliation_training.svg";
import fimmingIconSvg from "@/assets/fimming_training.svg";
import hstIconSvg from "@/assets/hst_training.svg";
import lstIconSvg from "@/assets/lst_training.svg";
import mainLineIconSvg from "@/assets/main_line_training.svg";
import scrogIconSvg from "@/assets/scrog_training.svg";
import sogIconSvg from "@/assets/sog_training.svg";
import toppingIconSvg from "@/assets/topping_training.svg";
import { ETrainingType } from "@/core/enums";

const translations = {
  [ETrainingType.DEFOLIATION]: "Подрезка",
  [ETrainingType.FIMMING]: "Фиминг",
  [ETrainingType.HST]: "HST",
  [ETrainingType.LST]: "LST",
  [ETrainingType.MAINLAINING]: "Мейнлейнинг",
  [ETrainingType.PERIOD1212]: "12-12",
  [ETrainingType.SCROG]: "SCROG",
  [ETrainingType.SOG]: "SOG",
  [ETrainingType.TOPPING]: "Topping",
};

const trainingIconsMap = {
  [ETrainingType.DEFOLIATION]: defolitationIconSvg,
  [ETrainingType.FIMMING]: fimmingIconSvg,
  [ETrainingType.HST]: hstIconSvg,
  [ETrainingType.LST]: lstIconSvg,
  [ETrainingType.MAINLAINING]: mainLineIconSvg,
  [ETrainingType.PERIOD1212]: twelveIconSvg,
  [ETrainingType.SCROG]: scrogIconSvg,
  [ETrainingType.SOG]: sogIconSvg,
  [ETrainingType.TOPPING]: toppingIconSvg,
};

interface ITrainingProps {
  used: ETrainingType;
}

export const Training: React.FC<ITrainingProps> = ({ used }) => {
  const title = translations[used];
  const iconUrl = trainingIconsMap[used];

  return (
    <SetupItem
      size="sm"
      iconSrc={iconUrl}
      title={title}
      description="Тренировка"
    />
  );
};
