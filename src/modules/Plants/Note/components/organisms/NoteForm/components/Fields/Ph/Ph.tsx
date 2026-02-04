import { NoteField } from "../NoteField";

import PhIcon from "@/assets/diarySetup/ph.svg?react";
import { EPhUnit } from "@/core/enums";
import { useField, useFormikContext } from "formik";
import React, { useEffect } from "react";

interface IPhProps {
  fieldName: string;
}

export const Ph: React.FC<IPhProps> = ({ fieldName }) => {
  const { setFieldValue } = useFormikContext();
  const unitFieldName = fieldName.replace(/\.value$/, ".unit");
  const [unitField] = useField(unitFieldName);

  useEffect(() => {
    if (!unitField.value) {
      setFieldValue(unitFieldName, EPhUnit.PH);
    }
  }, [setFieldValue, unitField.value, unitFieldName]);

  return (
    <NoteField
      fieldName={fieldName}
      placeholder="pH"
      icon={<PhIcon />}
      inputProps={{
        size: "small",
        type: "text",
        inputMode: "decimal",
        onChange: e => {
          const raw = e.target.value;
          const normalized = raw
            .replace(/,/g, ".")
            .replace(/[^0-9.]/g, "")
            .replace(/(\..*)\./g, "$1");

          setFieldValue(fieldName, normalized);
        },
        onBlur: e => {
          const raw = e.target.value;
          if (!raw) {
            return;
          }

          const parsed = Number.parseFloat(raw);
          if (Number.isNaN(parsed)) {
            setFieldValue(fieldName, "");
            return;
          }

          const clamped = Math.min(14, Math.max(0, parsed));
          setFieldValue(fieldName, clamped.toString());
        },
      }}
      // radioGroup={{
      //   defaultOption: "-",
      //   options: [["-", "-"]],
      // }}
    />
  );
};
