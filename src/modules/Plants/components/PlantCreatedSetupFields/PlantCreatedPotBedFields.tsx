import React, { useState } from "react";

import { createDefaultFieldInput } from "@growing/contracts";

import {
  PLANT_CREATED_BED_FIELD_IDS,
  PLANT_CREATED_POT_FIELD_IDS,
} from "@/core/constants/plantCreatedRegistry";

import { PlantCreatedExpandedSection } from "./PlantCreatedExpandedSection";
import {
  isRegistryFieldFilled,
  resolveRegistryFields,
  createPlantCreatedFieldRenderer,
  useRegistryFieldsById,
  type PlantCreatedRegistryFieldsProps,
} from "./plantCreatedRegistryFieldRender";
import { PlantCreatedSectionToggleButton } from "./PlantCreatedSectionToggleButton";

export type PlantCreatedPotBedFieldsProps = PlantCreatedRegistryFieldsProps;

export const PlantCreatedPotBedFields: React.FC<PlantCreatedPotBedFieldsProps> = ({
  formFields,
  fieldInputs,
  fieldErrors,
  disabled = false,
  onChange,
}) => {
  const fieldsById = useRegistryFieldsById(formFields);
  const potFields = resolveRegistryFields(fieldsById, PLANT_CREATED_POT_FIELD_IDS);
  const bedFields = resolveRegistryFields(fieldsById, PLANT_CREATED_BED_FIELD_IDS);
  const renderField = createPlantCreatedFieldRenderer({ fieldInputs, fieldErrors, disabled, onChange });

  const [showPot, setShowPot] = useState(() =>
    PLANT_CREATED_POT_FIELD_IDS.some(id => isRegistryFieldFilled(fieldInputs, id)),
  );
  const [showBed, setShowBed] = useState(() =>
    PLANT_CREATED_BED_FIELD_IDS.some(id => isRegistryFieldFilled(fieldInputs, id)),
  );

  const clearFields = (fieldIds: readonly string[]) => {
    for (const fieldId of fieldIds) {
      const field = fieldsById.get(fieldId);
      if (!field) {
        continue;
      }
      onChange(fieldId, createDefaultFieldInput(field));
    }
  };

  const togglePot = () => {
    if (showPot) {
      clearFields(PLANT_CREATED_POT_FIELD_IDS);
      setShowPot(false);
      return;
    }
    setShowPot(true);
  };

  const toggleBed = () => {
    if (showBed) {
      clearFields(PLANT_CREATED_BED_FIELD_IDS);
      setShowBed(false);
      return;
    }
    setShowBed(true);
  };

  return (
    <>
      <PlantCreatedSectionToggleButton
        expanded={showPot}
        onClick={togglePot}
        addLabel="Добавить горшок"
        removeLabel="Удалить горшок"
        accent="pot"
        disabled={disabled}
        icon={<span aria-hidden>🪴</span>}
      />
      {showPot ? (
        <PlantCreatedExpandedSection>{potFields.map(renderField)}</PlantCreatedExpandedSection>
      ) : null}

      <PlantCreatedSectionToggleButton
        expanded={showBed}
        onClick={toggleBed}
        addLabel="Добавить грядку"
        removeLabel="Удалить грядку"
        accent="bed"
        disabled={disabled}
        icon={<span aria-hidden>🌱</span>}
      />
      {showBed ? (
        <PlantCreatedExpandedSection>{bedFields.map(renderField)}</PlantCreatedExpandedSection>
      ) : null}
    </>
  );
};
