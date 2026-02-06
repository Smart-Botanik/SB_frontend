import { NoteField } from "../NoteField";

import HumidityIcon from "@/assets/diarySetup/smell_level.svg?react";
import { ESmellLevel } from "@/core/enums";

interface ISmellProps {
  fieldName: string;
}

export const Smell: React.FC<ISmellProps> = ({ fieldName }) => {
  return (
    <NoteField
      fieldName={fieldName}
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
