import { LengthField } from "../LengthField";

import HeightIcon from "@/assets/diarySetup/height.svg?react";



// @todo Пропс дриллинг, вероятно стоит править
interface IHeightProps {
  fieldName: string;
}

export const Height: React.FC<IHeightProps> = ({ fieldName }) => {
  return (
    <LengthField
      placeholder="Рост растения"
      icon={<HeightIcon />}
      fieldName={fieldName}
    />
  );
};
