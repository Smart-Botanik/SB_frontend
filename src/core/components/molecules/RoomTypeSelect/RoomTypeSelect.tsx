import React from "react";

import { Field, type FieldProps } from "formik";

import { HorizontalSelect } from "../HorizontalSelect";

import styles from "./RoomTypeSelect.module.scss";

import GreenHouseIcon from "@/assets/greenhouse.svg?react";
import IndoorIcon from "@/assets/indoor.svg?react";
import OutdoorIcon from "@/assets/outdoor.svg?react";
import { ERoomType } from "@/core/enums";

interface IRoomTypeSelectProps {
  fieldName: string;
  disabled?: boolean;
}

export const RoomTypeSelect: React.FC<IRoomTypeSelectProps> = ({ fieldName, disabled }) => {
  return (
    <Field name={fieldName}>
      {({ field, form }: FieldProps) => (
        <div className={styles.grid}>
          <HorizontalSelect.Button
            id="room-type-indoor-btn"
            disabled={disabled}
            icon={<IndoorIcon />}
            active={field.value === ERoomType.INDOOR}
            onClick={() => form.setFieldValue(fieldName, ERoomType.INDOOR)}
          >
            В помещении
          </HorizontalSelect.Button>

          <HorizontalSelect.Button
            id="room-type-outdoor-btn"
            disabled={disabled}
            icon={<OutdoorIcon />}
            active={field.value === ERoomType.OUTDOOR}
            onClick={() => form.setFieldValue(fieldName, ERoomType.OUTDOOR)}
          >
            Под солнцем
          </HorizontalSelect.Button>

          <HorizontalSelect.Button
            id="room-type-greenhouse-btn"
            disabled={disabled}
            icon={<GreenHouseIcon />}
            active={field.value === ERoomType.GREENHOUSE}
            onClick={() => form.setFieldValue(fieldName, ERoomType.GREENHOUSE)}
          >
            Теплица
          </HorizontalSelect.Button>
        </div>
      )}
    </Field>
  );
};
