import type { CSSProperties } from "react";

import { techOrganicColors } from "@growing/ui";

import {
  GROW_EXTENDED_LOCATION_TYPE_OPTIONS,
  GROW_LOCATION_TYPE_OPTIONS,
} from "./growLocationTypeOptions";
import styles from "../GrowCompactEnvironmentPicker/GrowCompactEnvironmentPicker.module.scss";

import type { ELocationType } from "@/interfaces";

export type GrowLocationTypePickerProps = {
  value?: ELocationType;
  onChange?: (value: ELocationType) => void;
  disabled?: boolean;
  variant?: "compact" | "extended";
};

export function GrowLocationTypePicker({
  value,
  onChange,
  disabled,
  variant = "compact",
}: GrowLocationTypePickerProps) {
  const options =
    variant === "extended" ? GROW_EXTENDED_LOCATION_TYPE_OPTIONS : GROW_LOCATION_TYPE_OPTIONS;
  const gridClass = variant === "extended" ? styles.gridThreeCol : styles.gridTwoCol;

  return (
    <div
      className={`${styles.grid} ${gridClass}`}
      role="radiogroup"
      aria-label="Расположение"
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
      {options.map(option => {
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
