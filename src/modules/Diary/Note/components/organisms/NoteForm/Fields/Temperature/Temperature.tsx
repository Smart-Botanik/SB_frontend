import { TempField } from "../TempField";

import TemperatureIcon from "@/assets/diarySetup/temperature.svg?react";



interface ITemperatureProps {
  fieldName: string;
}

export const Temperature: React.FC<ITemperatureProps> = ({ fieldName }) => {
  return (
    <TempField
      fieldName={fieldName}
      placeholder="Дневная температура в °C"
      icon={<TemperatureIcon />}
    />
  );
};
