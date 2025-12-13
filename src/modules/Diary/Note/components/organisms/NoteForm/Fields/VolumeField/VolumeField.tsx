import React from "react";

import { NoteField } from "../NoteField";

import { EVolumeUnit } from "@/core/enums";

interface IVolumeFieldProps {
  fieldName: string;
  placeholder: string;
  icon: React.ReactElement;
}

export const VolumeField: React.FC<IVolumeFieldProps> = ({
  fieldName,
  placeholder,
  icon,
}) => {
  return (
    <NoteField
      fieldName={fieldName}
      inputProps={{
        size: "small",
      }}
      placeholder={placeholder}
      // radioGroup={{
      //   defaultOption: EVolumeUnit.L,
      //   options: Object.entries(EVolumeUnit),
      // }}
      icon={icon}
    />
  );
};
