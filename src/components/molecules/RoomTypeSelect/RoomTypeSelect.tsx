import { HorizontalSelect } from "../HorizontalSelect";

import GreenHouseIcon from "@/assets/greenhouse.svg?react";
import IndoorIcon from "@/assets/indoor.svg?react";
import OutdoorIcon from "@/assets/outdoor.svg?react";


export const RoomTypeSelect = () => {
  return (
    <HorizontalSelect>
      <HorizontalSelect.Button icon={<IndoorIcon />}>
        В помещении
      </HorizontalSelect.Button>

      <HorizontalSelect.Button icon={<OutdoorIcon />}>
        Под солнцем
      </HorizontalSelect.Button>

      <HorizontalSelect.Button icon={<GreenHouseIcon />}>
        Теплица
      </HorizontalSelect.Button>
    </HorizontalSelect>
  );
};
