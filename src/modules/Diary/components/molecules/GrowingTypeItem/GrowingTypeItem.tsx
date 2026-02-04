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
  roomType: ERoomType;
}

export const RoomTypeInfoItem: React.FC<RoomTypeItemProps> = ({ roomType }) => {
  return (
    <Tooltip title="Тип помещения">
      <div>
        <InfoItem
          iconSlot={roomTypeIcons[roomType]}
          title={roomTypeTranslations[roomType]}
          subTitle="Тип помещения"
        />
      </div>
    </Tooltip>
  );
};
