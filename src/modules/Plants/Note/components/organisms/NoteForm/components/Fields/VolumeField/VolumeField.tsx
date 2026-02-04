import React, { useEffect } from "react";

import { NoteField } from "../NoteField";

import { EVolumeUnit } from "@/core/enums";
import { useVolumeUnit } from "@/core/hooks";
import { VolumeUnitSwitcher } from "../../../../../molecules/UnitSwitchers/VolumeUnitSwitcher";
import { useField, useFormikContext } from "formik";

interface IVolumeFieldProps {
  fieldName: string;
  placeholder: string;
  icon: React.ReactElement;
}

export const VolumeField: React.FC<IVolumeFieldProps> = ({ fieldName, placeholder, icon }) => {
  const { setFieldValue } = useFormikContext();
  const { volumeUnit, setVolumeUnit } = useVolumeUnit();
  const unitFieldName = fieldName.replace(/\.value$/, ".unit");
  const [unitField] = useField(unitFieldName);

  useEffect(() => {
    if (!unitField.value) {
      setFieldValue(unitFieldName, volumeUnit);
    }
  }, [setFieldValue, unitField.value, unitFieldName, volumeUnit]);

  return (
    <NoteField
      fieldName={fieldName}
      inputProps={{
        size: "small",
        addonAfter: (
          <VolumeUnitSwitcher
            value={(unitField.value as EVolumeUnit | undefined) ?? volumeUnit}
            onChange={(nextUnit: EVolumeUnit) => {
              setFieldValue(unitFieldName, nextUnit);
              setVolumeUnit(nextUnit);
            }}
          />
        ),
      }}
      placeholder={placeholder}
      // radioGroup={{
      //   defaultOption: EVolumeUnit.L,
      //   options: Object.entries(EVolumeUnit),
      // }}
      icon={icon}
    />
  );
};
