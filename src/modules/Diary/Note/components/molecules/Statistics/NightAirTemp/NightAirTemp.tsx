import React from "react";

import { SetupItem } from "@/core/components/molecules";

import nightTemperatureIconSrc from "@/assets/diarySetup/temperature_night.svg";
import { ETemperatureUnit } from "@/core/enums";
import { useTemperatureUnit } from "@/core/hooks";

interface INightAirTempProps {
  temp: number;
}
export const NightAirTemp: React.FC<INightAirTempProps> = ({ temp }) => {
  const { temperatureUnit } = useTemperatureUnit();

  return (
    <SetupItem
      size="sm"
      iconSrc={nightTemperatureIconSrc}
      title={temp + " " + (temperatureUnit === ETemperatureUnit.C ? "°C" : "℉")}
      description="Ночная температура"
    />
  );
};
