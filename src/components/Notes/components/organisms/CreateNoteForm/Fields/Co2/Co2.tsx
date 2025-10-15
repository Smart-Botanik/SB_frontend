import { NoteField } from "../NoteField";

import SvgIcon from "@/assets/diarySetup/co2.svg?react";



export const Co2: React.FC = () => {
  return (
    <NoteField
      placeholder="Уровень СО2"
      radioGroup={{
        defaultOption: "ppm",
        options: [["PPM", "ppm"]],
      }}
      icon={<SvgIcon />}
    />
  );
};
