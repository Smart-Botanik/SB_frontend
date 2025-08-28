import React from "react";

import { SetupItem } from "@/molecules";

import humidityIconSrc from "@/assets/diarySetup/humidity.svg";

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
