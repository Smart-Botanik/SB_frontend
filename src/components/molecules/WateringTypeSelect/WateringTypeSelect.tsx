import { HorizontalSelect } from "../HorizontalSelect";

import WateringManualIcon from "@/assets/watering_types/watering_manual.svg?react";
import WateringDripIcon from "@/assets/watering_types/watering_drip.svg?react";
import WateringHydroIcon from "@/assets/watering_types/watering_hydroponics.svg?react";
import WateringAeroIcon from "@/assets/watering_types/watering_aeroponics.svg?react";

export const WateringTypeSelect = () => {
  return (
    <HorizontalSelect>
      <HorizontalSelect.Button icon={<WateringManualIcon />}>
        Ручной полив
      </HorizontalSelect.Button>

      <HorizontalSelect.Button icon={<WateringDripIcon />}>
        Капельный
      </HorizontalSelect.Button>

      <HorizontalSelect.Button icon={<WateringHydroIcon />}>
        Гидропоника
      </HorizontalSelect.Button>

      <HorizontalSelect.Button icon={<WateringAeroIcon />}>
        Аэропоника
      </HorizontalSelect.Button>
    </HorizontalSelect>
  );
};
