import { LengthField } from "../LengthField";

import HeightIcon from "@/assets/diarySetup/height.svg?react";

export const Height: React.FC = () => {
  return <LengthField placeholder="Рост растения" icon={<HeightIcon />} />;
};
