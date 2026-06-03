import React, { useState } from "react";

import { createDefaultFieldInput } from "@growing/contracts";
import { CalendarOutlined } from "@ant-design/icons";

import { PLANT_CREATED_DATE_PERIOD_FIELD_IDS } from "@/core/constants/plantCreatedRegistry";

import { PlantCreatedExpandedSection } from "./PlantCreatedExpandedSection";
import {
  isRegistryFieldFilled,
  resolveRegistryFields,
  createPlantCreatedFieldRenderer,
  useRegistryFieldsById,
  type PlantCreatedRegistryFieldsProps,
} from "./plantCreatedRegistryFieldRender";
import { PlantCreatedSectionToggleButton } from "./PlantCreatedSectionToggleButton";

export type PlantCreatedDatePeriodFieldsProps = PlantCreatedRegistryFieldsProps;

export const PlantCreatedDatePeriodFields: React.FC<PlantCreatedDatePeriodFieldsProps> = ({
  formFields,
  fieldInputs,
  fieldErrors,
  disabled = false,
  onChange,
}) => {
  const fieldsById = useRegistryFieldsById(formFields);
  const datePeriodFields = resolveRegistryFields(fieldsById, PLANT_CREATED_DATE_PERIOD_FIELD_IDS);
  const renderField = createPlantCreatedFieldRenderer({ fieldInputs, fieldErrors, disabled, onChange });

  const [showDatePeriod, setShowDatePeriod] = useState(() =>
    PLANT_CREATED_DATE_PERIOD_FIELD_IDS.some(id => isRegistryFieldFilled(fieldInputs, id)),
  );

  const clearFields = () => {
    for (const fieldId of PLANT_CREATED_DATE_PERIOD_FIELD_IDS) {
      const field = fieldsById.get(fieldId);
      if (!field) {
        continue;
      }
      onChange(fieldId, createDefaultFieldInput(field));
    }
  };

  const toggleDatePeriod = () => {
    if (showDatePeriod) {
      clearFields();
      setShowDatePeriod(false);
      return;
    }
    setShowDatePeriod(true);
  };

  return (
    <>
      <PlantCreatedSectionToggleButton
        expanded={showDatePeriod}
        onClick={toggleDatePeriod}
        addLabel="Добавить дату и период"
        removeLabel="Удалить дату и период"
        accent="datePeriod"
        disabled={disabled}
        icon={<CalendarOutlined style={{ fontSize: 18, color: "#531dab" }} />}
      />
      {showDatePeriod ? (
        <PlantCreatedExpandedSection>{datePeriodFields.map(renderField)}</PlantCreatedExpandedSection>
      ) : null}
    </>
  );
};
