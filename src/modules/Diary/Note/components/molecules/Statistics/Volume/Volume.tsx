import React from "react";

import { SetupItem } from "@/core/components/molecules";

import type { IVolumeRecord } from "@/interfaces";

import wateringVolumeIconSrc from "@/assets/diarySetup/watering_volume.svg";
import { EVolumeUnit } from "@/core/enums";
import { useVolumeUnit } from "@/core/hooks";
import { transformVolume } from "@/core/utils";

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
