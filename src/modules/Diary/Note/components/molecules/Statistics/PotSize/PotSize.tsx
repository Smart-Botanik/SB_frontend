import React from "react";

import { SetupItem } from "@/core/components/molecules";

import type { IVolumeRecord } from "@/interfaces";

import potSizeIconSrc from "@/assets/diarySetup/pot_size.svg";
import { EVolumeUnit } from "@/core/enums";
import { useVolumeUnit } from "@/core/hooks";
import { transformVolume } from "@/core/utils";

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
