import React from "react";

import { SetupItem } from "@/molecules";

import { useTdsUnit } from "@/hooks";

import { transformTds } from "@/utils";
import { ETdsUnit } from "@/enums";
import tdsIconSrc from "@/assets/diarySetup/tds.svg";

import type { ITdsRecord } from "@/interfaces";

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
