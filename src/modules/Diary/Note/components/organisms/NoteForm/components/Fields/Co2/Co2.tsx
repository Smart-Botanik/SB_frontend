import { NoteField } from "../NoteField";

import SvgIcon from "@/assets/diarySetup/co2.svg?react";



interface ICo2Props {
  fieldName: string;
}

export const Co2: React.FC<ICo2Props> = ({ fieldName }) => {
  return (
    <NoteField
      fieldName={fieldName}
      placeholder="Уровень СО2"
      radioGroup={{
        defaultOption: "ppm",
        options: [["PPM", "ppm"]],
      }}
      icon={<SvgIcon />}
    />
  );
};
