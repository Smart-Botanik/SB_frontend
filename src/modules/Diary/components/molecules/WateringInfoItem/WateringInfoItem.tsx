import React from "react";

import { Tooltip } from "antd";

import { InfoItem } from "@/core/components/molecules";

import WateringAeroIcon from "@/assets/watering_types/watering_aeroponics.svg?react";
import WateringDripIcon from "@/assets/watering_types/watering_drip.svg?react";
import WateringHydroIcon from "@/assets/watering_types/watering_hydroponics.svg?react";
import WateringManualIcon from "@/assets/watering_types/watering_manual.svg?react";
import { EWateringType } from "@/core/enums";

const wateringTypeIcons = {
  [EWateringType.MANUAL]: <WateringManualIcon />,
  [EWateringType.DRIP]: <WateringDripIcon />,
  [EWateringType.HYDROPONICS]: <WateringHydroIcon />,
  [EWateringType.AEROPONICS]: <WateringAeroIcon />,
};

const wateringTypeTranslations = {
  [EWateringType.MANUAL]: "Ручной полив",
  [EWateringType.DRIP]: "Капельный",
  [EWateringType.HYDROPONICS]: "Гидропоника",
  [EWateringType.AEROPONICS]: "Аэропоника",
};

interface WateringInfoItemProps {
  wateringType: EWateringType;
}

export const WateringInfoItem: React.FC<WateringInfoItemProps> = ({ wateringType }) => {
  return (
    <Tooltip title="Способ полива">
      <div>
        <InfoItem
          iconSlot={wateringTypeIcons[wateringType]}
          title={wateringTypeTranslations[wateringType]}
          subTitle="Способ полива"
        />
      </div>
    </Tooltip>
  );
};
