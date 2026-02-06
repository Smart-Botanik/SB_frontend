import { TempField } from "../TempField";

import SvgIcon from "@/assets/diarySetup/temperature_night.svg?react";


interface INightAirTempProps {
  fieldName: string;
}

export const NightAirTemp: React.FC<INightAirTempProps> = ({ fieldName }) => {
  return (
    <TempField fieldName={fieldName} placeholder="Ночная температура воздуха" icon={<SvgIcon />} />
  );
};
