import React from "react";

import { Tooltip } from "antd";

import { InfoItem } from "@/core/components/molecules";

import GreenHouseIcon from "@/assets/greenhouse.svg?react";
import IndoorIcon from "@/assets/indoor.svg?react";
import OutdoorIcon from "@/assets/outdoor.svg?react";
import { ERoomType } from "@/core/enums";

const roomTypeIcons = {
  [ERoomType.INDOOR]: <IndoorIcon />,
  [ERoomType.OUTDOOR]: <OutdoorIcon />,
  [ERoomType.GREENHOUSE]: <GreenHouseIcon />,
};

const roomTypeTranslations = {
  [ERoomType.INDOOR]: "В помещении",
  [ERoomType.OUTDOOR]: "Под солнцем",
  [ERoomType.GREENHOUSE]: "Теплица",
};

interface RoomTypeItemProps {
  locationType: ERoomType;
}

export const RoomTypeInfoItem: React.FC<RoomTypeItemProps> = ({ locationType }) => {
  return (
    <Tooltip title="Тип локации">
      <div>
        <InfoItem
          iconSlot={roomTypeIcons[locationType]}
          title={roomTypeTranslations[locationType]}
          subTitle="Тип локации"
        />
      </div>
    </Tooltip>
  );
};
