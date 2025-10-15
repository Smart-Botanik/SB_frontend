import React, { type PropsWithChildren } from "react";

import { Tag } from "antd";

import { periodColors } from "@/constants";
import { EPeriod } from "@/enums";

interface IPeriodTagProps extends PropsWithChildren {
  color: EPeriod;
}

export const PeriodTag: React.FC<IPeriodTagProps> = ({ color, children }) => {
  return <Tag color={periodColors[color]}>{children || color}</Tag>;
};
