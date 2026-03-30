import React, { useMemo } from "react";

import { Field, type FieldProps } from "formik";

import { HorizontalSelect } from "../HorizontalSelect";

import styles from "./EnvironmentTypeSelect.module.scss";


import type { ELocationSubType, ELocationType } from "@/interfaces";

interface EnvironmentTypeSelectProps {
  fieldName: string;
  locationType?: ELocationType;
  disabled?: boolean;
  onChange?: (next: ELocationSubType | undefined) => void;
}

const optionsByLocationType: Record<ELocationType, { value: ELocationSubType; label: string }[]> = {
  indoor: [
    { value: "indoor_growbox", label: "Гроубокс" },
    { value: "indoor_cabinet", label: "Шкаф" },
    { value: "indoor_pc_case", label: "Корпус ПК" },
    { value: "indoor_shelf", label: "Полка" },
    { value: "indoor_room", label: "Комната" },
  ],
  outdoor: [
    { value: "outdoor_bed", label: "Грядка" },
    { value: "outdoor_soil", label: "Грунт" },
    { value: "outdoor_pot", label: "Горшок" },
  ],
  greenhouse: [
    { value: "greenhouse_classic", label: "Теплица (классическая)" },
    { value: "greenhouse_tunnel", label: "Теплица (туннель)" },
  ],
};

export const EnvironmentTypeSelect: React.FC<EnvironmentTypeSelectProps> = ({
  fieldName,
  locationType,
  disabled,
  onChange,
}) => {
  const options = useMemo(() => {
    if (!locationType) return [];
    return optionsByLocationType[locationType] ?? [];
  }, [locationType]);

  if (!locationType) return null;

  return (
    <Field name={fieldName}>
      {({ field, form }: FieldProps) => (
        <div className={styles.grid}>
          {options.map(o => (
            <HorizontalSelect.Button
              key={o.value}
              disabled={disabled}
              icon={<div style={{ width: 24, height: 24 }} />}
              active={field.value === o.value}
              onClick={() => {
                form.setFieldValue(fieldName, o.value);
                onChange?.(o.value);
              }}
            >
              {o.label}
            </HorizontalSelect.Button>
          ))}
        </div>
      )}
    </Field>
  );
};
