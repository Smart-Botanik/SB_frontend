import React from "react";

import { SetupItem } from "@/core/components/molecules";

import scheduleIconSrc from "@/assets/diarySetup/schedule.svg";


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
