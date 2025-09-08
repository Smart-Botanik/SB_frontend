import React from "react";

import { NoteField } from "../NoteField";

import { ETemperatureUnit } from "@/enums";

interface ITempFieldProps {
  placeholder: string;
  icon: React.ReactElement;
}

export const TempField: React.FC<ITempFieldProps> = ({ placeholder, icon }) => {
  return (
    <NoteField
      placeholder={placeholder}
      // radioGroup={{
      //   defaultOption: ETemperatureUnit.C,
      //   options: Object.entries(ETemperatureUnit).map(([key, value]) => [
      //     key + "°",
      //     value,
      //   ]),
      // }}
      inputProps={{
        size: "small",
        type: "number",
      }}
      icon={icon}
    />
  );
};
