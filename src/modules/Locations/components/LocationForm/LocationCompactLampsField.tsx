import styles from "./LocationCompactDimensionsFields.module.scss";

import { LocationLampsField } from "./LocationLampsField";

import type { IEquipmentLamp } from "@/interfaces";

export type LocationCompactLampsFieldProps = {
  value?: IEquipmentLamp[];
  onChange?: (lamps: IEquipmentLamp[]) => void;
  disabled?: boolean;
};

export function LocationCompactLampsField({
  value,
  onChange,
  disabled,
}: LocationCompactLampsFieldProps) {
  return (
    <div className={styles.root}>
      <div className={styles.header}>
        <div className={styles.headerLabels}>
          <span className={styles.sectionLabel}>Лампы</span>
        </div>
      </div>

      <LocationLampsField
        value={value}
        onChange={onChange}
        disabled={disabled}
        variant="compact"
      />
    </div>
  );
}
