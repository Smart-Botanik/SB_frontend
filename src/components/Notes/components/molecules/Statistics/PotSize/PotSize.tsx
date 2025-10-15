import React from "react";

import { SetupItem } from "@/molecules";

import type { IVolumeRecord } from "@/interfaces";

import potSizeIconSrc from "@/assets/diarySetup/pot_size.svg";
import { EVolumeUnit } from "@/enums";
import { useVolumeUnit } from "@/hooks";
import { transformVolume } from "@/utils";

interface IPotSizeProps {
  potSize: IVolumeRecord;
}
export const PotSize: React.FC<IPotSizeProps> = ({ potSize }) => {
  const { volumeUnit } = useVolumeUnit();

  return (
    <SetupItem
      size="sm"
      iconSrc={potSizeIconSrc}
      title={String(
        potSize.unit === EVolumeUnit.L && volumeUnit === EVolumeUnit.L
          ? potSize.value
          : transformVolume(potSize.value, EVolumeUnit.GAL)
      )}
      description="Размер горшка"
    />
  );
};
