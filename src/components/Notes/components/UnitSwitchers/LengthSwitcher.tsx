import { Radio } from "antd";

import { useLengthUnit } from "@/hooks";

import { ELengthUnit } from "@/enums";

const options = [
  { label: "см", value: ELengthUnit.CM },
  { label: "дюйм", value: ELengthUnit.INCH },
];

export const LengthSwitcher = () => {
  const { lengthUnit, setLengthUnit } = useLengthUnit();

  return (
    <Radio.Group
      options={options}
      value={lengthUnit}
      onChange={(e) => {
        e.preventDefault();
        setLengthUnit(e.target.value);
      }}
      size="small"
      optionType="button"
      buttonStyle="solid"
    />
  );
};
