import React from "react";

import { NoteField } from "../NoteField";

interface ILengthFieldProps {
  fieldName: string;
  placeholder: string;
  icon: React.ReactElement;
  inputId?: string;
  disabled?: boolean;
}

export const LengthField: React.FC<ILengthFieldProps> = ({
  fieldName,
  placeholder,
  icon,
  inputId,
  disabled,
}) => {
  return (
    <NoteField
      fieldName={fieldName}
      inputId={inputId}
      placeholder={placeholder}
      // radioGroup={{
      //   defaultOption: ELengthUnit.CM,
      //   options: Object.entries(ELengthUnit),
      // }}
      inputProps={{
        size: "middle",
        type: "number",
      }}
      icon={icon}
      disabled={disabled}
    />
  );
};
