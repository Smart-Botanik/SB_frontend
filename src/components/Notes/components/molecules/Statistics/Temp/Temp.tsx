import React from "react";

import { SetupItem } from "@/molecules";

import { useTemperatureUnit } from "@/hooks";

import { transformTemperatureUnits } from "@/utils";
import { ETemperatureUnit } from "@/enums";
import temperatureIconSrc from "@/assets/diarySetup/temperature.svg";

import type { ITemperatureRecord } from "@/interfaces";

interface ITempProps {
  temp: ITemperatureRecord;
}

export const Temp: React.FC<ITempProps> = ({ temp }) => {
  const { temperatureUnit } = useTemperatureUnit();

  return (
    <SetupItem
      size="sm"
      iconSrc={temperatureIconSrc}
      title={String(
        temp.unit === ETemperatureUnit.C &&
          temperatureUnit === ETemperatureUnit.C
          ? temp.value
          : transformTemperatureUnits(temp.value, ETemperatureUnit.F)
      )}
      description="Дневная температура воздуха"
    />
  );
};
