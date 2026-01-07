import { TempField } from "../TempField";

import SvgIcon from "@/assets/diarySetup/substrate_temperature.svg?react";


interface ISubstrateTempProps {
  fieldName: string;
}

export const SubstrateTemp: React.FC<ISubstrateTempProps> = ({ fieldName }) => {
  return <TempField fieldName={fieldName} placeholder="Температура субстрата" icon={<SvgIcon />} />;
};
