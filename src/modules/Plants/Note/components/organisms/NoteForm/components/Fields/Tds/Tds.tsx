import React from "react";

import { NoteField } from "../NoteField";

import TdsIcon from "@/assets/diarySetup/tds.svg?react";

interface IPhProps {
  fieldName: string;
}

export const Tds: React.FC<IPhProps> = ({ fieldName }) => {
  return (
    <NoteField
      fieldName={fieldName}
      placeholder="TDS"
      icon={<TdsIcon />}
      inputProps={{ size: "small" }}
      // radioGroup={{
      //   defaultOption: ETdsUnit.PPM,
      //   options: Object.entries(ETdsUnit),
      // }}
    />
  );
};
