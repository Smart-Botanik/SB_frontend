import { TempField } from "../TempField";

import SvgIcon from "@/assets/diarySetup/substrate_temperature.svg?react";



export const SubstrateTemp: React.FC = () => {
  return <TempField placeholder="Температура субстрата" icon={<SvgIcon />} />;
};
