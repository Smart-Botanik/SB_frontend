import { LengthField } from "../LengthField";

import SvgIcon from "@/assets/diarySetup/lamp_distance.svg?react";



interface ILampDistanceProps {
  fieldName: string;
}

export const LampDistance: React.FC<ILampDistanceProps> = ({ fieldName }) => {
  return (
    <LengthField
      fieldName={fieldName}
      placeholder="Расстояние от лампы до куста"
      icon={<SvgIcon />}
    />
  );
};
