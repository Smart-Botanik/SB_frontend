import React from "react";

import { SetupItem } from "@/core/components/molecules";

import type { ITemperatureRecord } from "@/interfaces";

import temperatureIconSrc from "@/assets/diarySetup/temperature.svg";
import { ETemperatureUnit } from "@/core/enums";
import { useTemperatureUnit } from "@/core/hooks";
import { transformTemperatureUnits } from "@/core/utils";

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
      description=" Температура"
    />
  );
};
