import { VolumeField } from "../VolumeField";

import VolumeIcon from "@/assets/diarySetup/watering_volume.svg?react";

interface IVolumveProps {
  fieldName: string;
}

export const Volume: React.FC<IVolumveProps> = ({ fieldName }) => {
  return (
    <VolumeField
      fieldName={fieldName}
      placeholder="Объем в литрах"
      icon={<VolumeIcon />}
      inputProps={{ size: "small", type: "number", step: "any", min: 0 }}
    />
  );
};
