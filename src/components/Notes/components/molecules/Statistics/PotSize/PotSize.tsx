import React from "react";

import { useVolumeUnit } from "@/hooks";
import { SetupItem } from "@/molecules";

import { transformVolume } from "@/utils";
import potSizeIconSrc from "@/assets/diarySetup/pot_size.svg";
import { EVolumeUnit } from "@/enums";

import type { IVolumeRecord } from "@/interfaces";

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
