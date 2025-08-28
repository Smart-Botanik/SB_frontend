import { Radio } from "antd";

import { useVolumeUnit } from "@/hooks";

import { EVolumeUnit } from "@/enums";

const options = [
  { label: "галлон", value: EVolumeUnit.G },
  { label: "л", value: EVolumeUnit.L },
];

export const VolumeUnitSwitcher = () => {
  const { volumeUnit, setVolumeUnit } = useVolumeUnit();

  return (
    <Radio.Group
      options={options}
      value={volumeUnit}
      onChange={(e) => {
        e.preventDefault();
        setVolumeUnit(e.target.value);
      }}
      size="small"
      optionType="button"
      buttonStyle="solid"
    />
  );
};
