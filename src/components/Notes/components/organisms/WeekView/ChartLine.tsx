import { useRef } from "react";

import { getRandomFlatColor } from "@/utils";

interface IChartLineProps {
  percents: number;
}

export const ChartLine: React.FC<IChartLineProps> = ({ percents }) => {
  const color = useRef(getRandomFlatColor());

  return (
    <div
      style={{
        background: color.current,
        width: percents + "%",
        height: "16px",
        borderRadius: "4px",
      }}
    />
  );
};
