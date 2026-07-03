import styles from "./LocationCompactDimensionsFields.module.scss";

import { LocationVentilationFansField } from "./LocationVentilationFansField";

import type { IEquipmentVentilationFan } from "@/interfaces";

export type LocationCompactVentilationFieldProps = {
  value?: IEquipmentVentilationFan[];
  onChange?: (fans: IEquipmentVentilationFan[]) => void;
  disabled?: boolean;
};

export function LocationCompactVentilationField({
  value,
  onChange,
  disabled,
}: LocationCompactVentilationFieldProps) {
  return (
    <div className={styles.root}>
      <div className={styles.header}>
        <div className={styles.headerLabels}>
          <span className={styles.sectionLabel}>Вентиляция</span>
        </div>
      </div>

      <LocationVentilationFansField
        value={value}
        onChange={onChange}
        disabled={disabled}
        variant="compact"
      />
    </div>
  );
}
