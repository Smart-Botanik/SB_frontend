import { TempField } from "../TempField";

import SvgIcon from "@/assets/diarySetup/solution_temperature.svg?react";



export const SolutionTemp: React.FC = () => {
  return <TempField placeholder="Температура раствора" icon={<SvgIcon />} />;
};
