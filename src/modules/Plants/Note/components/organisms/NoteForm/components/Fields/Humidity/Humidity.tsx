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
        size: "middle",
        type: "number",
      }}
      icon={<HumidityIcon />}
      disabled={disabled}
    />
  );
};
