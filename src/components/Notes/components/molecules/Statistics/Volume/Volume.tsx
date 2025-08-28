import React from "react";

import { useVolumeUnit } from "@/hooks";
import { SetupItem } from "@/molecules";

import { transformVolume } from "@/utils";
import wateringVolumeIconSrc from "@/assets/diarySetup/watering_volume.svg";
import { EVolumeUnit } from "@/enums";

import type { IVolumeRecord } from "@/interfaces";

interface IVolumeProps {
  volume: IVolumeRecord;
}

export const Volume: React.FC<IVolumeProps> = ({ volume }) => {
  const { volumeUnit } = useVolumeUnit();

  return (
    <SetupItem
      size="sm"
      iconSrc={wateringVolumeIconSrc}
      title={String(
        volume.unit === EVolumeUnit.L && volumeUnit === EVolumeUnit.L
          ? volume.value
          : transformVolume(volume.value, EVolumeUnit.GAL)
      )}
      description="Объем полива на 1 куст за сутки"
    />
  );
};
