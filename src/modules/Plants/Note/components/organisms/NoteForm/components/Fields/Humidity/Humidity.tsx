import { NoteField } from "../NoteField";

import HumidityIcon from "@/assets/diarySetup/humidity.svg?react";

interface IHumidityProps {
  fieldName: string;
  disabled?: boolean;
}

export const Humidity: React.FC<IHumidityProps> = ({ fieldName, disabled }) => {
  return (
    <NoteField
      fieldName={fieldName}
      inputId="humidity"
      placeholder="Влажность воздуха"
      // radioGroup={{
      //   defaultOption: "percent",
      //   options: [["%", "percent"]],
      // }}
      inputProps={{
        size: "small",
        type: "number",
        step: "any",
        min: 0,
      }}
      icon={<HumidityIcon />}
      disabled={disabled}
    />
  );
};
