import React, { useMemo } from "react";

import { Field, type FieldProps, useFormikContext } from "formik";

import {
  CabinetIcon,
  GrowboxIcon,
  RoomIcon,
  ShelfIcon,
  TableIcon,
} from "@/core/components/atoms/EnvironmentTypeIcons";
import { useFeatureFlag } from "@/core/hooks";

import { HorizontalSelect } from "../HorizontalSelect";
import { GrowCompactEnvironmentPicker } from "@/modules/Grow/components/GrowCompactEnvironmentPicker";

import styles from "./EnvironmentTypeSelect.module.scss";

import type { ELocationSubType, ELocationType } from "@/interfaces";

interface EnvironmentTypeSelectProps {
  fieldName: string;
  locationType?: ELocationType;
  disabled?: boolean;
  compact?: boolean;
  onChange?: (next: ELocationSubType | undefined) => void;
}

const optionsByLocationType: Record<ELocationType, { value: ELocationSubType; label: string }[]> = {
  indoor: [
    { value: "indoor_growbox", label: "Гроубокс" },
    { value: "indoor_cabinet", label: "Шкаф" },
    { value: "indoor_table", label: "Стол" },
    { value: "indoor_shelf", label: "Полка" },
    { value: "indoor_room", label: "Комната" },
    { value: "indoor_pc_case", label: "Корпус ПК" },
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

const ENVIRONMENT_ICONS: Partial<Record<ELocationSubType, React.ReactNode>> = {
  indoor_growbox: <GrowboxIcon />,
  indoor_cabinet: <CabinetIcon />,
  indoor_table: <TableIcon />,
  indoor_shelf: <ShelfIcon />,
  indoor_room: <RoomIcon />,
};

export const EnvironmentTypeSelect: React.FC<EnvironmentTypeSelectProps> = ({
  fieldName,
  locationType,
  disabled,
  compact = false,
  onChange,
}) => {
  const adminExtraRulesEnabled = useFeatureFlag("adminExtraRules");
  const { values } = useFormikContext<Record<string, ELocationSubType | undefined>>();
  const currentSubType = values[fieldName];

  const options = useMemo(() => {
    if (!locationType) return [];
    const base = optionsByLocationType[locationType] ?? [];
    if (adminExtraRulesEnabled) return base;
    return base.filter(
      option => option.value !== "indoor_pc_case" || option.value === currentSubType,
    );
  }, [locationType, adminExtraRulesEnabled, currentSubType]);

  if (!locationType) return null;

  if (compact && locationType === "indoor") {
    return (
      <Field name={fieldName}>
        {({ field, form }: FieldProps) => (
          <GrowCompactEnvironmentPicker
            value={field.value}
            disabled={disabled}
            onChange={value => {
              form.setFieldValue(fieldName, value);
              onChange?.(value);
            }}
          />
        )}
      </Field>
    );
  }

  return (
    <Field name={fieldName}>
      {({ field, form }: FieldProps) => (
        <div className={compact ? styles.gridCompact : styles.grid}>
          {options.map(o => (
            <HorizontalSelect.Button
              key={o.value}
              disabled={disabled}
              icon={ENVIRONMENT_ICONS[o.value] ?? <span className={styles.fallbackIcon} />}
              active={field.value === o.value}
              compact={compact}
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
