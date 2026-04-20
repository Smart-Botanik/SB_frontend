import React from "react";


import type { ITemperatureRecord } from "@/interfaces";

import substrateTemperatureIconSrc from "@/assets/diarySetup/substrate_temperature.svg";
import { SetupItem } from "@/core/components/molecules";
import { ETemperatureUnit } from "@/core/enums";
import { useTemperatureUnit } from "@/core/hooks";
import { transformTemperatureUnits } from "@/core/utils";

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
