import { TempField } from "../TempField";

import SvgIcon from "@/assets/diarySetup/solution_temperature.svg?react";


interface ISolutionTempProps {
  fieldName: string;
}

export const SolutionTemp: React.FC<ISolutionTempProps> = ({ fieldName }) => {
  return <TempField fieldName={fieldName} placeholder="Температура раствора" icon={<SvgIcon />} />;
};
