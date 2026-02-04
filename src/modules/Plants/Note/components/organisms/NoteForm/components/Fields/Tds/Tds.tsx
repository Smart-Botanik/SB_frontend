import { NoteField } from "../NoteField";

import TdsIcon from "@/assets/diarySetup/tds.svg?react";
import { ETdsUnit } from "@/core/enums";
import { useTdsUnit } from "@/core/hooks";
import { TdsSwitcher } from "../../../../../molecules/UnitSwitchers/TdsSwitcher";
import { useField, useFormikContext } from "formik";
import React, { useEffect } from "react";

interface IPhProps {
  fieldName: string;
}

export const Tds: React.FC<IPhProps> = ({ fieldName }) => {
  const { setFieldValue } = useFormikContext();
  const { tdsUnit, setTdsUnit } = useTdsUnit();
  const unitFieldName = fieldName.replace(/\.value$/, ".unit");
  const [unitField] = useField(unitFieldName);

  useEffect(() => {
    if (!unitField.value) {
      setFieldValue(unitFieldName, tdsUnit);
    }
  }, [setFieldValue, tdsUnit, unitField.value, unitFieldName]);

  return (
    <NoteField
      fieldName={fieldName}
      placeholder="TDS"
      icon={<TdsIcon />}
      inputProps={{
        size: "small",
        addonAfter: (
          <TdsSwitcher
            value={(unitField.value as ETdsUnit | undefined) ?? tdsUnit}
            onChange={(nextUnit: ETdsUnit) => {
              setFieldValue(unitFieldName, nextUnit);
              setTdsUnit(nextUnit);
            }}
          />
        ),
      }}
      // radioGroup={{
      //   defaultOption: ETdsUnit.PPM,
      //   options: Object.entries(ETdsUnit),
      // }}
    />
  );
};
