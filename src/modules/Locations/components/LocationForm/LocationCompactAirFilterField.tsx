import styles from "./LocationCompactDimensionsFields.module.scss";

import { LocationAirFilterField } from "./LocationAirFilterField";

import type { IEquipmentAirFilter } from "@/interfaces";

export type LocationCompactAirFilterFieldProps = {
  value?: IEquipmentAirFilter[];
  onChange?: (filters: IEquipmentAirFilter[]) => void;
  disabled?: boolean;
};

export function LocationCompactAirFilterField({
  value,
  onChange,
  disabled,
}: LocationCompactAirFilterFieldProps) {
  return (
    <div className={styles.root}>
      <div className={styles.header}>
        <div className={styles.headerLabels}>
          <span className={styles.sectionLabel}>Фильтр воздуха</span>
        </div>
      </div>

      <LocationAirFilterField
        value={value}
        onChange={onChange}
        disabled={disabled}
        variant="compact"
      />
    </div>
  );
}
