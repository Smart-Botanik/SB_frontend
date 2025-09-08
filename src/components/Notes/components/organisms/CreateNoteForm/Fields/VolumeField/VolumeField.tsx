import React from "react";

import { NoteField } from "../NoteField";

import { EVolumeUnit } from "@/enums";

interface IVolumeFieldProps {
  placeholder: string;
  icon: React.ReactElement;
}

export const VolumeField: React.FC<IVolumeFieldProps> = ({
  placeholder,
  icon,
}) => {
  return (
    <NoteField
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
