import React from "react";

import { Field, type FieldProps } from "formik";

import { HorizontalSelect } from "@/core/components/molecules";

import type { ICreateDiaryForm } from "@/interfaces";

import WateringAeroIcon from "@/assets/watering_types/watering_aeroponics.svg?react";
import WateringDripIcon from "@/assets/watering_types/watering_drip.svg?react";
import WateringHydroIcon from "@/assets/watering_types/watering_hydroponics.svg?react";
import WateringManualIcon from "@/assets/watering_types/watering_manual.svg?react";
import { EWateringType } from "@/core/enums";

interface IWateringTypeSelectProps {
  fieldName: string;
  disabled?: boolean;
}

export const WateringTypeSelect: React.FC<IWateringTypeSelectProps> = ({ fieldName, disabled }) => {
  return (
    <Field name={fieldName}>
      {({ field, form }: FieldProps) => (
        <HorizontalSelect>
          <HorizontalSelect.Button
            id="watering-type-manual-btn"
            disabled={disabled}
            icon={<WateringManualIcon />}
            active={field.value === EWateringType.MANUAL}
            onClick={() => form.setFieldValue(fieldName, EWateringType.MANUAL)}
          >
            Ручной полив
          </HorizontalSelect.Button>

          <HorizontalSelect.Button
            id="watering-type-drip-btn"
            disabled={disabled}
            icon={<WateringDripIcon />}
            active={field.value === EWateringType.DRIP}
            onClick={() => form.setFieldValue(fieldName, EWateringType.DRIP)}
          >
            Капельный
          </HorizontalSelect.Button>

          <HorizontalSelect.Button
            id="watering-type-hydroponics-btn"
            disabled={disabled}
            icon={<WateringHydroIcon />}
            active={field.value === EWateringType.HYDROPONICS}
            onClick={() => form.setFieldValue(fieldName, EWateringType.HYDROPONICS)}
          >
            Гидропоника
          </HorizontalSelect.Button>

          <HorizontalSelect.Button
            id="watering-type-aeroponics-btn"
            disabled={disabled}
            icon={<WateringAeroIcon />}
            active={field.value === EWateringType.AEROPONICS}
            onClick={() => form.setFieldValue(fieldName, EWateringType.AEROPONICS)}
          >
            Аэропоника
          </HorizontalSelect.Button>
        </HorizontalSelect>
      )}
    </Field>
  );
};
