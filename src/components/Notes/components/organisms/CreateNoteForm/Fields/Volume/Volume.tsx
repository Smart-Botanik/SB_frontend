import { VolumeField } from "../VolumeField";

import VolumeIcon from "@/assets/diarySetup/watering_volume.svg?react";

export const Volume: React.FC = () => {
  return (
    <VolumeField
      placeholder="Объем полива на 1 куст за сутки"
      icon={<VolumeIcon />}
    />
  );
};
