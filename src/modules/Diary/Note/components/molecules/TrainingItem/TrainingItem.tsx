import React from "react";

import { InfoItem } from "@/core/components/molecules";

import training1212svg from "@/assets/techniques/12-12_technique.svg";
import defoliationSvg from "@/assets/techniques/defoliation_training.svg";
import fimmingSvg from "@/assets/techniques/fimming_training.svg";
import hstSvg from "@/assets/techniques/hst_training.svg";
import lstSvg from "@/assets/techniques/lst_training.svg";
import mainLainingSvg from "@/assets/techniques/main_line_training.svg";
import scrogSvg from "@/assets/techniques/scrog_training.svg";
import sogSvg from "@/assets/techniques/sog_training.svg";
import toppingSvg from "@/assets/techniques/topping_training.svg";
import { ETrainingType } from "@/core/enums";


interface ITrainingItemProps {
  trainingType: ETrainingType;
  subTitle: string;
}

const trainingTranslations = {
  [ETrainingType.LST]: "LST",
  [ETrainingType.HST]: "HST",
  [ETrainingType.SOG]: "SOG",
  [ETrainingType.SCROG]: "SCROG",
  [ETrainingType.TOPPING]: "Топпинг",
  [ETrainingType.FIMMING]: "ФИМинг",
  [ETrainingType.DEFOLIATION]: "Дефолиация",
  [ETrainingType.MAINLAINING]: "Мэйн-лайнинг",
  [ETrainingType.PERIOD1212]: "12-12 от семечки",
};

const trainingIcons = {
  [ETrainingType.LST]: lstSvg,
  [ETrainingType.HST]: hstSvg,
  [ETrainingType.SOG]: sogSvg,
  [ETrainingType.SCROG]: scrogSvg,
  [ETrainingType.TOPPING]: toppingSvg,
  [ETrainingType.FIMMING]: fimmingSvg,
  [ETrainingType.DEFOLIATION]: defoliationSvg,
  [ETrainingType.MAINLAINING]: mainLainingSvg,
  [ETrainingType.PERIOD1212]: training1212svg,
};

export const TrainingItem: React.FC<ITrainingItemProps> = ({
  trainingType,
  subTitle,
}) => {
  return (
    <InfoItem
      icon={trainingIcons[trainingType] || ""}
      title={trainingTranslations[trainingType] || ""}
      subTitle={subTitle}
    />
  );
};
