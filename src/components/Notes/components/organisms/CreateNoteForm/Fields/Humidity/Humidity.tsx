import { NoteField } from "../NoteField";

import HumidityIcon from "@/assets/diarySetup/humidity.svg?react";

export const Humidity: React.FC = () => {
  return (
    <NoteField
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
