import { NoteField } from "../NoteField";

import TdsIcon from "@/assets/diarySetup/tds.svg?react";

import { ETdsUnit } from "@/enums";

export const Tds: React.FC = () => {
  return (
    <NoteField
      placeholder="TDS"
      icon={<TdsIcon />}
      inputProps={{
        size: "small",
      }}
      // radioGroup={{
      //   defaultOption: ETdsUnit.PPM,
      //   options: Object.entries(ETdsUnit),
      // }}
    />
  );
};
