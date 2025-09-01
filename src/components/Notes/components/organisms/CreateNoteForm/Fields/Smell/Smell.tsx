import { NoteField } from "../NoteField";

import HumidityIcon from "@/assets/diarySetup/smell_level.svg?react";

import { ESmellLevel } from "@/enums";

export const Smell: React.FC = () => {
  return (
    <NoteField
      placeholder="Влажность воздуха"
      icon={<HumidityIcon />}
      withInput={false}
      radioGroup={{
        defaultOption: ESmellLevel.small,
        options: Object.entries(ESmellLevel),
      }}
    />
  );
};
