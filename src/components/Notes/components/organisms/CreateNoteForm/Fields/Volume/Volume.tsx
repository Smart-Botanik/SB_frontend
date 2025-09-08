import { VolumeField } from "../VolumeField";

import VolumeIcon from "@/assets/diarySetup/watering_volume.svg?react";

export const Volume: React.FC = () => {
  return <VolumeField placeholder="Объем в литрах" icon={<VolumeIcon />} />;
};
