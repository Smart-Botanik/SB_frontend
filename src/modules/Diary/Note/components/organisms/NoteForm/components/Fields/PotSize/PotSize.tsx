import { TempField } from "../TempField";

import SvgIcon from "@/assets/diarySetup/pot_size.svg?react";


interface IPotSizeProps {
  fieldName: string;
}

export const PotSize: React.FC<IPotSizeProps> = ({ fieldName }) => {
  return <TempField fieldName={fieldName} placeholder="Размер горшка" icon={<SvgIcon />} />;
};
