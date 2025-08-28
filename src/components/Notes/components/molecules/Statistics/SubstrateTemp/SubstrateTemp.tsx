import React from "react";

import { useTemperatureUnit } from "@/hooks";
import { SetupItem } from "@/molecules";

import { transformTemperatureUnits } from "@/utils";
import substrateTemperatureIconSrc from "@/assets/diarySetup/substrate_temperature.svg";
import { ETemperatureUnit } from "@/enums";

import type { ITemperatureRecord } from "@/interfaces";

interface ISubstrateTempProps {
  substrateTemp: ITemperatureRecord;
}

export const SubstrateTemp: React.FC<ISubstrateTempProps> = ({
  substrateTemp,
}) => {
  const { temperatureUnit } = useTemperatureUnit();

  return (
    <SetupItem
      size="sm"
      iconSrc={substrateTemperatureIconSrc}
      title={String(
        substrateTemp.unit === ETemperatureUnit.C &&
          temperatureUnit === ETemperatureUnit.C
          ? substrateTemp.value
          : transformTemperatureUnits(substrateTemp.value, ETemperatureUnit.F)
      )}
      description="Температура субстрата"
    />
  );
};
