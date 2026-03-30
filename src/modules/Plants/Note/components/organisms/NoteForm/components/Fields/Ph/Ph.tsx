import React from "react";

import { useFormikContext } from "formik";

import { NoteField } from "../NoteField";

import PhIcon from "@/assets/diarySetup/ph.svg?react";

interface IPhProps {
  fieldName: string;
}

export const Ph: React.FC<IPhProps> = ({ fieldName }) => {
  const { setFieldValue } = useFormikContext();

  return (
    <NoteField
      fieldName={fieldName}
      placeholder="pH"
      icon={<PhIcon />}
      inputProps={{
        size: "small",
        type: "number",
        step: "any",
        min: 0,
        max: 14,
        onBlur: e => {
          const raw = e.target.value;
          if (!raw) return;

          const parsed = Number.parseFloat(raw);
          if (Number.isNaN(parsed)) {
            setFieldValue(fieldName, "");
            return;
          }

          const clamped = Math.min(14, Math.max(0, parsed));
          setFieldValue(fieldName, clamped.toString());
        },
      }}
    />
  );
};
