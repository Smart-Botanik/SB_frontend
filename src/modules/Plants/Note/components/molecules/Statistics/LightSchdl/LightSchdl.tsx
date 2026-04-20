import React from "react";

import scheduleIconSrc from "@/assets/diarySetup/schedule.svg";
import { SetupItem } from "@/core/components/molecules";



interface ILightSchdlProps {
  lightSchedule: number;
}

export const LightSchdl: React.FC<ILightSchdlProps> = ({ lightSchedule }) => {
  return (
    <SetupItem
      size="sm"
      iconSrc={scheduleIconSrc}
      title={`${lightSchedule} / ${24 - lightSchedule} ч`}
      description="Свет"
    />
  );
};
