import React from "react";

import { NoteField } from "../NoteField";

import { ELengthUnit } from "@/enums";

interface ILengthFieldProps {
  placeholder: string;
  icon: React.ReactElement;
}

export const LengthField: React.FC<ILengthFieldProps> = ({
  placeholder,
  icon,
}) => {
  return (
    <NoteField
      placeholder={placeholder}
      // radioGroup={{
      //   defaultOption: ELengthUnit.CM,
      //   options: Object.entries(ELengthUnit),
      // }}
      inputProps={{
        size: "small",
        type: "number",
      }}
      icon={icon}
    />
  );
};
