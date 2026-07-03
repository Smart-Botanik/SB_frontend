import type { CSSProperties } from "react";

import { techOrganicColors } from "@growing/ui";

import { GROW_LOCATION_MACROS } from "./growLocationMacros";
import styles from "../GrowCompactEnvironmentPicker/GrowCompactEnvironmentPicker.module.scss";

import type { ELocationSubType } from "@/interfaces";

export type GrowLocationMacroPickerProps = {
  value?: ELocationSubType;
  onChange?: (value: ELocationSubType) => void;
  disabled?: boolean;
};

export function GrowLocationMacroPicker({
  value,
  onChange,
  disabled,
}: GrowLocationMacroPickerProps) {
  return (
    <div
      className={styles.grid}
      role="radiogroup"
      aria-label="Популярные типы места"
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
      {GROW_LOCATION_MACROS.map(macro => {
        const active = value === macro.value;
        return (
          <button
            key={macro.value}
            type="button"
            role="radio"
            aria-checked={active}
            disabled={disabled}
            className={active ? styles.optionActive : styles.option}
            onClick={() => onChange?.(macro.value)}
          >
            <span className={styles.icon}>{macro.icon}</span>
            <span className={styles.label}>{macro.label}</span>
          </button>
        );
      })}
    </div>
  );
}
