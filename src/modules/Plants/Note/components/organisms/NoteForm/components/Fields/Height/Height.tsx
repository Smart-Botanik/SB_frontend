import { LengthField } from "../LengthField";

import HeightIcon from "@/assets/diarySetup/height.svg?react";

// @todo Пропс дриллинг, вероятно стоит править
interface IHeightProps {
  fieldName: string;
  disabled?: boolean;
}

export const Height: React.FC<IHeightProps> = ({ fieldName, disabled }) => {
  return (
    <LengthField
      placeholder="Рост растения"
      icon={<HeightIcon />}
      fieldName={fieldName}
      inputId="height"
      disabled={disabled}
    />
  );
};
