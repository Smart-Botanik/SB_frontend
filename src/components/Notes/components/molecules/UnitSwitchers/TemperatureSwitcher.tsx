import { Radio } from "antd";

import { ETemperatureUnit } from "@/enums";
import { useTemperatureUnit } from "@/hooks";

const options = [
  { label: "°C", value: ETemperatureUnit.C },
  { label: "°F", value: ETemperatureUnit.F },
];

export const TemperatureSwitcher = () => {
  const { temperatureUnit, setTemperatureUnit } = useTemperatureUnit();

  return (
    <Radio.Group
      options={options}
      value={temperatureUnit}
      onChange={(e) => {
        e.preventDefault();
        setTemperatureUnit(e.target.value);
      }}
      size="small"
      optionType="button"
      buttonStyle="solid"
    />
  );
};
