import React from "react";

import humidityIconSrc from "@/assets/diarySetup/humidity.svg";
import { SetupItem } from "@/core/components/molecules";


interface IHumidityProps {
  humidity: number;
}

export const Humidity: React.FC<IHumidityProps> = ({ humidity }) => {
  return (
    <SetupItem
      size="sm"
      iconSrc={humidityIconSrc}
      title={humidity + "%"}
      description="Влажность"
    />
  );
};
