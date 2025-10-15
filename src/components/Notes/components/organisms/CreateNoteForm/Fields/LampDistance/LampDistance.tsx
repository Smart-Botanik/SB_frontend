import { LengthField } from "../LengthField";

import SvgIcon from "@/assets/diarySetup/lamp_distance.svg?react";



export const LampDistance: React.FC = () => {
  return (
    <LengthField
      placeholder="Расстояние от лампы до куста"
      icon={<SvgIcon />}
    />
  );
};
