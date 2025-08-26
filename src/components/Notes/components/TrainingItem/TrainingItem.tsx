import React from "react";

// import { InfoItem } from "../InfoItem";
// import { InfoItem } from "../../../Diary/molecules";
import { InfoItem } from "../../../Diary/components";
import { ETrainingType } from "@/enums";

import lstSvg from "@/assets/lst_training.svg";
import hstSvg from "@/assets/hst_training.svg";
import sogSvg from "@/assets/sog_training.svg";
import scrogSvg from "@/assets/scrog_training.svg";
import toppingSvg from "@/assets/topping_training.svg";
import fimmingSvg from "@/assets/fimming_training.svg";
import defoliationSvg from "@/assets/defoliation_training.svg";
import mainLainingSvg from "@/assets/main_line_training.svg";
import training1212svg from "@/assets/12-12_technique.svg";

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
