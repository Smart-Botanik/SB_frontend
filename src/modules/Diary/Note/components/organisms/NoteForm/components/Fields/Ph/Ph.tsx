import { NoteField } from "../NoteField";

import PhIcon from "@/assets/diarySetup/ph.svg?react";

interface IPhProps {
  fieldName: string;
}

export const Ph: React.FC<IPhProps> = ({ fieldName }) => {
  return (
    <NoteField
      fieldName={fieldName}
      placeholder="pH"
      icon={<PhIcon />}
      inputProps={{
        size: "small",
        type: "number",
      }}
      // radioGroup={{
      //   defaultOption: "-",
      //   options: [["-", "-"]],
      // }}
    />
  );
};
