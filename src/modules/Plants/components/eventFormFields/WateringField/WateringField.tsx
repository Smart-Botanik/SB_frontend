import React, { useMemo } from "react";

import { UxWateringFormPresentation } from "@growing/ui";
import { useFormikContext } from "formik";
import { observer } from "mobx-react-lite";

import type { IWateringEventFormValues } from "@/modules/Plants/forms/WateringEventForm/WateringEventForm";

import {
  mapUxToWateringItem,
  mapWateringItemToUx,
  NUTRIENT_UNIT_OPTIONS,
  tdsUnitLabel,
  volumeUnitLabel,
  WATERING_FORM_LABELS,
} from "./wateringFieldMappers";

import { useTdsUnit, useVolumeUnit } from "@/core/hooks";
import { useWateringCatalogPicker } from "@/modules/Plants/hooks/useWateringCatalogPicker";

interface WateringFieldProps {
  name: string;
  singleWatering?: boolean;
  disabled?: boolean;
}

export const WateringField: React.FC<WateringFieldProps> = observer(function WateringField({
  name,
  disabled = false,
}) {
  const { values, setFieldValue } = useFormikContext<IWateringEventFormValues>();
  const { tdsUnit } = useTdsUnit();
  const { volumeUnit } = useVolumeUnit();
  const { productsModalConfig, productCardLabels } = useWateringCatalogPicker(!disabled);

  const baseName = `${name}.0`;
  const item = values.watering?.[0];

  const uxValue = useMemo(() => mapWateringItemToUx(item), [item]);

  const handleChange = (next: ReturnType<typeof mapWateringItemToUx>) => {
    setFieldValue(baseName, mapUxToWateringItem(next, { tdsUnit, volumeUnit }));
  };

  return (
    <UxWateringFormPresentation
      value={uxValue}
      onChange={handleChange}
      disabled={disabled}
      labels={WATERING_FORM_LABELS}
      tdsUnitLabel={tdsUnitLabel(tdsUnit)}
      volumeUnitLabel={volumeUnitLabel(volumeUnit)}
      nutrientUnitOptions={NUTRIENT_UNIT_OPTIONS}
      productCardLabels={productCardLabels}
      productsModal={productsModalConfig}
    />
  );
});
