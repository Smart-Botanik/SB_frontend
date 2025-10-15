import React from "react";

import { SetupItem } from "@/molecules";

import type { ITemperatureRecord } from "@/interfaces";

import solutionTemperatureIconSrc from "@/assets/diarySetup/solution_temperature.svg";
import { ETemperatureUnit } from "@/enums";
import { useTemperatureUnit } from "@/hooks";
import { transformTemperatureUnits } from "@/utils";

interface ISolutionTempProps {
  solutionTemp: ITemperatureRecord;
}

export const SolutionTemp: React.FC<ISolutionTempProps> = ({
  solutionTemp,
}) => {
  const { temperatureUnit } = useTemperatureUnit();

  return (
    <SetupItem
      size="sm"
      iconSrc={solutionTemperatureIconSrc}
      title={String(
        solutionTemp.unit === ETemperatureUnit.C &&
          temperatureUnit === ETemperatureUnit.C
          ? solutionTemp.value
          : transformTemperatureUnits(solutionTemp.value, ETemperatureUnit.F)
      )}
      description="Температура раствора"
    />
  );
};
