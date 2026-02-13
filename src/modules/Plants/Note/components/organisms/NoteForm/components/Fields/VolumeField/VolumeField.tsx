import React from "react";

import { type InputProps } from "antd";

import { NoteField } from "../NoteField";

interface IVolumeFieldProps {
  fieldName: string;
  placeholder: string;
  icon: React.ReactElement;
  inputProps?: InputProps;
}

export const VolumeField: React.FC<IVolumeFieldProps> = ({
  fieldName,
  placeholder,
  icon,
  inputProps,
}) => {
  return (
    <NoteField
      fieldName={fieldName}
      placeholder={placeholder}
      // radioGroup={{
      //   defaultOption: EVolumeUnit.L,
      //   options: Object.entries(EVolumeUnit),
      // }}
      icon={icon}
      inputProps={inputProps}
    />
  );
};
