import React from "react";


import twelveIconSvg from "@/assets/techniques/12-12_technique.svg";
import defolitationIconSvg from "@/assets/techniques/defoliation_training.svg";
import fimmingIconSvg from "@/assets/techniques/fimming_training.svg";
import hstIconSvg from "@/assets/techniques/hst_training.svg";
import lstIconSvg from "@/assets/techniques/lst_training.svg";
import mainLineIconSvg from "@/assets/techniques/main_line_training.svg";
import scrogIconSvg from "@/assets/techniques/scrog_training.svg";
import sogIconSvg from "@/assets/techniques/sog_training.svg";
import toppingIconSvg from "@/assets/techniques/topping_training.svg";
import { SetupItem } from "@/core/components/molecules";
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
