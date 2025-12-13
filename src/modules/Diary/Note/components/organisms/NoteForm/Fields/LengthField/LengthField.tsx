import React from "react";

import { NoteField } from "../NoteField";

interface ILengthFieldProps {
  fieldName: string;
  placeholder: string;
  icon: React.ReactElement;
}

export const LengthField: React.FC<ILengthFieldProps> = ({
  fieldName,
  placeholder,
  icon,
}) => {
  return (
    <NoteField
      fieldName={fieldName}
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
