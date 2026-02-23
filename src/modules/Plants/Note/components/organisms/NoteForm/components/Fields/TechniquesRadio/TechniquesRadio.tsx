import React from "react";

import { Checkbox, Flex, Image } from "antd";
import { useField, useFormikContext } from "formik";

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

export const trainingIconsMap = {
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

export const trainingLabels = {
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

interface ITechniquesRadioProps {
  fieldName: string;
  disabled?: boolean;
}

export const TechniquesRadio: React.FC<ITechniquesRadioProps> = ({ fieldName, disabled }) => {
  const { setFieldValue, isSubmitting } = useFormikContext();
  const [field] = useField<ETrainingType[] | undefined>(fieldName);

  const handleChange = (checkedValues: ETrainingType[]) => {
    setFieldValue(fieldName, checkedValues);
  };

  return (
    <Checkbox.Group
      disabled={isSubmitting || disabled}
      value={field.value || []}
      onChange={handleChange}
      style={{
        display: "flex",
        gap: "18px",
        flexWrap: "wrap",
      }}
    >
      {Object.values(ETrainingType).map(value => {
        return (
          <Checkbox key={value} value={value}>
            <Flex gap="small" justify="center" align="center" vertical>
              <Image src={trainingIconsMap[value as ETrainingType]} width={30} preview={false} />
              {trainingLabels[value]}
            </Flex>
          </Checkbox>
        );
      })}
    </Checkbox.Group>
  );
};
