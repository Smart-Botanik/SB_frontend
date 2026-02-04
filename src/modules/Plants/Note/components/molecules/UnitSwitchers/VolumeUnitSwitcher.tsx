import { Radio } from "antd";

import { EVolumeUnit } from "@/core/enums";
import { useVolumeUnit } from "@/core/hooks";

const options = [
  { label: "галлон", value: EVolumeUnit.GAL },
  { label: "л", value: EVolumeUnit.L },
];

interface VolumeUnitSwitcherProps {
  value?: EVolumeUnit;
  onChange?: (value: EVolumeUnit) => void;
}

export const VolumeUnitSwitcher: React.FC<VolumeUnitSwitcherProps> = ({ value, onChange }) => {
  const { volumeUnit, setVolumeUnit } = useVolumeUnit();
  const resolvedValue = value ?? volumeUnit;

  return (
    <Radio.Group
      options={options}
      value={resolvedValue}
      onChange={e => {
        e.preventDefault();
        const nextValue = e.target.value as EVolumeUnit;
        onChange?.(nextValue);
        if (!onChange) {
          setVolumeUnit(nextValue);
        }
      }}
      size="small"
      optionType="button"
      buttonStyle="solid"
    />
  );
};
