import React from "react";

import { Flex, Image, Typography } from "antd";

import styles from "./NoteTechniquesSection.module.scss";

import twelveIconSvg from "@/assets/techniques/12-12_technique.svg";
import defoliationIconSvg from "@/assets/techniques/defoliation_training.svg";
import fimmingIconSvg from "@/assets/techniques/fimming_training.svg";
import hstIconSvg from "@/assets/techniques/hst_training.svg";
import lstIconSvg from "@/assets/techniques/lst_training.svg";
import mainLineIconSvg from "@/assets/techniques/main_line_training.svg";
import scrogIconSvg from "@/assets/techniques/scrog_training.svg";
import sogIconSvg from "@/assets/techniques/sog_training.svg";
import toppingIconSvg from "@/assets/techniques/topping_training.svg";
import { ETrainingType } from "@/core/enums";
import { Separator } from "@/modules/Plants/Note/components";

const trainingIconsMap = {
  [ETrainingType.DEFOLIATION]: defoliationIconSvg,
  [ETrainingType.FIMMING]: fimmingIconSvg,
  [ETrainingType.HST]: hstIconSvg,
  [ETrainingType.LST]: lstIconSvg,
  [ETrainingType.MAINLAINING]: mainLineIconSvg,
  [ETrainingType.PERIOD1212]: twelveIconSvg,
  [ETrainingType.SCROG]: scrogIconSvg,
  [ETrainingType.SOG]: sogIconSvg,
  [ETrainingType.TOPPING]: toppingIconSvg,
};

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

interface INoteTechniquesSectionProps {
  techniques?: string[];
}

export const NoteTechniquesSection: React.FC<INoteTechniquesSectionProps> = ({ techniques }) => {
  if (!techniques?.length) {
    return null;
  }

  return (
    <Flex style={{ padding: "0.25rem 0.85rem" }} vertical>
      <Separator className={styles.separator}>Техники</Separator>
      <Flex wrap gap={12} align="center">
        {techniques.map(technique => (
          <Flex key={technique} gap={6} align="center">
            <Image
              src={trainingIconsMap[technique as ETrainingType]}
              width={20}
              preview={false}
              alt={translations[technique as ETrainingType]}
            />
            <Typography.Text
              style={{
                fontSize: 12,
              }}
            >
              {translations[technique as ETrainingType]}
            </Typography.Text>
          </Flex>
        ))}
      </Flex>
    </Flex>
  );
};
