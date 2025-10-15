import { TempField } from "../TempField";

import SvgIcon from "@/assets/diarySetup/pot_size.svg?react";



export const PotSize: React.FC = () => {
  return <TempField placeholder="Размер горшка" icon={<SvgIcon />} />;
};
