import { NoteField } from "../NoteField";

import PhIcon from "@/assets/diarySetup/ph.svg?react";

export const Ph: React.FC = () => {
  return (
    <NoteField
      placeholder="pH"
      icon={<PhIcon />}
      inputProps={{
        size: "small",
      }}
      // radioGroup={{
      //   defaultOption: "-",
      //   options: [["-", "-"]],
      // }}
    />
  );
};
