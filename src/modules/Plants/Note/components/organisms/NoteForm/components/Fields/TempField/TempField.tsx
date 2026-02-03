import React from "react";

import { NoteField } from "../NoteField";

interface ITempFieldProps {
  fieldName: string;
  placeholder: string;
  icon: React.ReactElement;
  inputId?: string;
  disabled?: boolean;
}

export const TempField: React.FC<ITempFieldProps> = ({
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
      //   defaultOption: ETemperatureUnit.C,
      //   options: Object.entries(ETemperatureUnit).map(([key, value]) => [
      //     key + "°",
      //     value,
      //   ]),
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
