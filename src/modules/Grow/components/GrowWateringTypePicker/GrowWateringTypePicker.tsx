import type { CSSProperties } from "react";

import { techOrganicColors } from "@growing/ui";

import { GROW_WATERING_TYPE_OPTIONS } from "./growWateringTypeOptions";
import styles from "../GrowCompactEnvironmentPicker/GrowCompactEnvironmentPicker.module.scss";

import type { EWateringType } from "@/core/enums";

export type GrowWateringTypePickerProps = {
  value?: EWateringType;
  onChange?: (value: EWateringType) => void;
  disabled?: boolean;
};

export function GrowWateringTypePicker({ value, onChange, disabled }: GrowWateringTypePickerProps) {
  return (
    <div
      className={`${styles.grid} ${styles.gridTwoCol}`}
      role="radiogroup"
      aria-label="Способ полива"
      style={
        {
          "--grow-env-border": `${techOrganicColors.outlineVariant}80`,
          "--grow-env-fg": techOrganicColors.secondary,
          "--grow-env-hover-bg": `${techOrganicColors.secondary}0d`,
          "--grow-env-hover-border": `${techOrganicColors.secondary}66`,
          "--grow-env-active-bg": `${techOrganicColors.primary}14`,
          "--grow-env-active-border": techOrganicColors.primary,
          "--grow-env-active-fg": techOrganicColors.primary,
        } as CSSProperties
      }
    >
      {GROW_WATERING_TYPE_OPTIONS.map(option => {
        const active = value === option.value;
        return (
          <button
            key={option.value}
            type="button"
            role="radio"
            aria-checked={active}
            disabled={disabled}
            className={active ? styles.optionActive : styles.option}
            onClick={() => onChange?.(option.value)}
          >
            <span className={styles.icon}>{option.icon}</span>
            <span className={styles.label}>{option.label}</span>
          </button>
        );
      })}
    </div>
  );
}
