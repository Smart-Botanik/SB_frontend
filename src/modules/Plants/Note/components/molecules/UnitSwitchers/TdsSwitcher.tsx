import { Radio } from "antd";

import { ETdsUnit } from "@/core/enums";
import { useTdsUnit } from "@/core/hooks";

const options = [
  { label: "TDS", value: ETdsUnit.TDS },
  { label: "PPM", value: ETdsUnit.PPM },
  { label: "EC", value: ETdsUnit.EC },
];

interface TdsSwitcherProps {
  value?: ETdsUnit;
  onChange?: (value: ETdsUnit) => void;
}

export const TdsSwitcher: React.FC<TdsSwitcherProps> = ({ value, onChange }) => {
  const { tdsUnit, setTdsUnit } = useTdsUnit();
  const resolvedValue = value ?? tdsUnit;

  return (
    <Radio.Group
      options={options}
      value={resolvedValue}
      onChange={e => {
        e.preventDefault();
        const nextValue = e.target.value as ETdsUnit;
        onChange?.(nextValue);
        if (!onChange) {
          setTdsUnit(nextValue);
        }
      }}
      size="small"
      optionType="button"
      buttonStyle="solid"
    />
  );
};
