import React from "react";

import { SetupItem } from "@/molecules";

import type { ITdsRecord } from "@/interfaces";

import tdsIconSrc from "@/assets/diarySetup/tds.svg";
import { ETdsUnit } from "@/enums";
import { useTdsUnit } from "@/hooks";
import { transformTds } from "@/utils";

interface ITdsProps {
  tds: ITdsRecord;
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
