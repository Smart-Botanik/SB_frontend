import { NoteField } from "../NoteField";

import HumidityIcon from "@/assets/diarySetup/humidity.svg?react";



interface IHumidityProps {
  fieldName: string;
}

export const Humidity: React.FC<IHumidityProps> = ({ fieldName }) => {
  return (
    <NoteField
      fieldName={fieldName}
      placeholder="Влажность воздуха"
      // radioGroup={{
      //   defaultOption: "percent",
      //   options: [["%", "percent"]],
      // }}
      inputProps={{
        size: "small",
        type: "number",
      }}
      icon={<HumidityIcon />}
    />
  );
};
