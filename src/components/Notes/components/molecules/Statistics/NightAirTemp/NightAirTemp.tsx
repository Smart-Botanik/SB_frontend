import React from "react";

import { useTemperatureUnit } from "@/hooks";
import { SetupItem } from "@/molecules";

import nightTemperatureIconSrc from "@/assets/diarySetup/temperature_night.svg";
import { ETemperatureUnit } from "@/enums";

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
