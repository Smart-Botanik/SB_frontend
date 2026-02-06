import { TempField } from "../TempField";

import TemperatureIcon from "@/assets/diarySetup/temperature.svg?react";

interface ITemperatureProps {
  fieldName: string;
  disabled?: boolean;
}

export const Temperature: React.FC<ITemperatureProps> = ({ fieldName, disabled }) => {
  return (
    <TempField
      fieldName={fieldName}
      placeholder="Дневная температура в °C"
      icon={<TemperatureIcon />}
      inputId="temperature"
      disabled={disabled}
    />
  );
};
