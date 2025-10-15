import { TempField } from "../TempField";

import SvgIcon from "@/assets/diarySetup/temperature_night.svg?react";



export const NightAirTemp: React.FC = () => {
  return (
    <TempField placeholder="Ночная температура воздуха" icon={<SvgIcon />} />
  );
};
