import { Radio } from "antd";

import { ETdsUnit } from "@/core/enums";
import { useTdsUnit } from "@/core/hooks";

const options = [{ label: "PPM", value: ETdsUnit.PPM }];

export const TdsSwitcher = () => {
  const { tdsUnit, setTdsUnit } = useTdsUnit();

  return (
    <Radio.Group
      options={options}
      value={tdsUnit}
      onChange={(e) => {
        e.preventDefault();
        setTdsUnit(e.target.value);
      }}
      size="small"
      optionType="button"
      buttonStyle="solid"
    />
  );
};
