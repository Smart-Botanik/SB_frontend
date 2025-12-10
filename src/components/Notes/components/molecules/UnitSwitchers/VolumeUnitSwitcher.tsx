import { Radio } from "antd";

import { EVolumeUnit } from "@/enums";
import { useVolumeUnit } from "@/hooks";


const options = [
  { label: "галлон", value: EVolumeUnit.GAL },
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
