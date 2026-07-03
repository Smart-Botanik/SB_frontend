import type { CSSProperties } from "react";

import { techOrganicColors } from "@growing/ui";

import { getGrowEnvironmentOptions } from "./growEnvironmentOptions";
import styles from "./GrowCompactEnvironmentPicker.module.scss";

import { useFeatureFlag } from "@/core/hooks";

import type { ELocationSubType, ELocationType } from "@/interfaces";

export type GrowCompactEnvironmentPickerProps = {
  value?: ELocationSubType;
  locationType?: ELocationType;
  onChange?: (value: ELocationSubType) => void;
  disabled?: boolean;
  variant?: "compact" | "extended";
};

export function GrowCompactEnvironmentPicker({
  value,
  locationType = "indoor",
  onChange,
  disabled,
  variant = "compact",
}: GrowCompactEnvironmentPickerProps) {
  const adminExtraRulesEnabled = useFeatureFlag("adminExtraRules");
  const options = getGrowEnvironmentOptions(locationType, variant, {
    includePcCase: adminExtraRulesEnabled,
    currentSubType: value,
  });

  return (
    <div
      className={styles.grid}
      role="radiogroup"
      aria-label="Тип окружения"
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
