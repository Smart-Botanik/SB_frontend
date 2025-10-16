import React from "react";

import { Field, type FieldProps } from "formik";

import { HorizontalSelect } from "../HorizontalSelect";

import type { ICreateDiaryForm } from "@/interfaces";

import GreenHouseIcon from "@/assets/greenhouse.svg?react";
import IndoorIcon from "@/assets/indoor.svg?react";
import OutdoorIcon from "@/assets/outdoor.svg?react";
import { ERoomType } from "@/enums";

interface IRoomTypeSelectProps {
  fieldName: string;
  disabled?: boolean;
}

export const RoomTypeSelect: React.FC<IRoomTypeSelectProps> = ({ fieldName, disabled }) => {
  return (
    <Field name={fieldName}>
      {({ field, form }: FieldProps) => (
        <HorizontalSelect>
          <HorizontalSelect.Button
            disabled={disabled}
            icon={<IndoorIcon />}
            active={field.value === ERoomType.INDOOR}
            onClick={() => form.setFieldValue(fieldName, ERoomType.INDOOR)}
          >
            В помещении
          </HorizontalSelect.Button>

          <HorizontalSelect.Button
            disabled={disabled}
            icon={<OutdoorIcon />}
            active={field.value === ERoomType.OUTDOOR}
            onClick={() => form.setFieldValue(fieldName, ERoomType.OUTDOOR)}
          >
            Под солнцем
          </HorizontalSelect.Button>

          <HorizontalSelect.Button
            disabled={disabled}
            icon={<GreenHouseIcon />}
            active={field.value === ERoomType.GREENHOUSE}
            onClick={() => form.setFieldValue(fieldName, ERoomType.GREENHOUSE)}
          >
            Теплица
          </HorizontalSelect.Button>
        </HorizontalSelect>
      )}
    </Field>
  );
};
