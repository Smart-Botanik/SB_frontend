import { TempField } from "../TempField";

import TemperatureIcon from "@/assets/diarySetup/temperature.svg?react";

export const Temperature: React.FC = () => {
  return (
    <TempField
      placeholder="Дневная температура воздуха"
      icon={<TemperatureIcon />}
    />
  );
};
