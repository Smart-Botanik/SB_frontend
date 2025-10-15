import React from "react";

import { SetupItem } from "@/molecules";

import type { IVolumeRecord } from "@/interfaces";

import wateringVolumeIconSrc from "@/assets/diarySetup/watering_volume.svg";
import { EVolumeUnit } from "@/enums";
import { useVolumeUnit } from "@/hooks";
import { transformVolume } from "@/utils";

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
