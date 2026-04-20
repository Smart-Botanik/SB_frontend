import React from "react";


import type { TTdsRecord } from "@/interfaces";

import tdsIconSrc from "@/assets/diarySetup/tds.svg";
import { SetupItem } from "@/core/components/molecules";
import { ETdsUnit } from "@/core/enums";
import { useTdsUnit } from "@/core/hooks";
import { transformTds } from "@/core/utils";

interface ITdsProps {
  tds: TTdsRecord;
}

export const Tds: React.FC<ITdsProps> = ({ tds }) => {
  const { tdsUnit } = useTdsUnit();

  return (
    <SetupItem
      size="sm"
      iconSrc={tdsIconSrc}
      title={String(
        tds.unit === ETdsUnit.PPM && tdsUnit === ETdsUnit.PPM
          ? tds.value
          : transformTds(tds.value, ETdsUnit.PPM)
      )}
      description="TDS"
    />
  );
};
