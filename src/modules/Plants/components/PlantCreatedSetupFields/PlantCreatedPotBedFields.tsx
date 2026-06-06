import React, { useMemo, useState } from "react";

import { createDefaultFieldInput } from "@growing/contracts";
import { observer } from "mobx-react-lite";

import {
  PLANT_CREATED_BED_FIELD_IDS,
  PLANT_CREATED_POT_FIELD_IDS,
  PLANT_CREATED_PROFILE_KEY,
} from "@/core/constants/plantCreatedRegistry";
import { useRegistryProfileForm } from "@/core/hooks";

import { PlantCreatedExpandedSection } from "./PlantCreatedExpandedSection";
import {
  createPlantCreatedFieldRenderer,
  isRegistryFieldFilled,
  resolveRegistryFields,
  useRegistryFieldsById,
  type PlantCreatedRegistrySectionProps,
} from "./plantCreatedRegistryFieldRender";
import {
  PlantCreatedBedMinusIcon,
  PlantCreatedPotMinusIcon,
  PLANT_CREATED_SECTION_ICON_COLORS,
  PlantCreatedSectionToggleButton,
} from "./PlantCreatedSectionToggleButton";

export type PlantCreatedPotBedFieldsProps = PlantCreatedRegistrySectionProps;

export const PlantCreatedPotBedFields: React.FC<PlantCreatedPotBedFieldsProps> = observer(
  ({ enabled = true, disabled = false, sessionScope }) => {
    const { formFields, fieldInputs, fieldErrors, setFieldValue, isLoading } = useRegistryProfileForm({
      profileKey: PLANT_CREATED_PROFILE_KEY,
      enabled,
      sessionScope,
    });
    const fieldsById = useRegistryFieldsById(formFields);
    const potFields = useMemo(
      () => resolveRegistryFields(fieldsById, PLANT_CREATED_POT_FIELD_IDS),
      [fieldsById],
    );
    const bedFields = useMemo(
      () => resolveRegistryFields(fieldsById, PLANT_CREATED_BED_FIELD_IDS),
      [fieldsById],
    );
    const renderField = createPlantCreatedFieldRenderer({
      fieldInputs,
      fieldErrors,
      disabled: disabled || isLoading,
      onChange: setFieldValue,
    });

    const [showPot, setShowPot] = useState(() =>
      PLANT_CREATED_POT_FIELD_IDS.some(id => isRegistryFieldFilled(fieldInputs, id)),
    );
    const [showBed, setShowBed] = useState(() =>
      PLANT_CREATED_BED_FIELD_IDS.some(id => isRegistryFieldFilled(fieldInputs, id)),
    );

    const clearFields = (fields: typeof potFields) => {
      for (const field of fields) {
        setFieldValue(field.fieldId, createDefaultFieldInput(field));
      }
    };

    const togglePot = () => {
      if (showPot) {
        clearFields(potFields);
        setShowPot(false);
        return;
      }
      setShowPot(true);
    };

    const toggleBed = () => {
      if (showBed) {
        clearFields(bedFields);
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
          disabled={disabled || isLoading}
          icon={<span aria-hidden>🪴</span>}
          removeIcon={<PlantCreatedPotMinusIcon color={PLANT_CREATED_SECTION_ICON_COLORS.pot} />}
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
          disabled={disabled || isLoading}
          icon={<span aria-hidden>🌱</span>}
          removeIcon={<PlantCreatedBedMinusIcon color={PLANT_CREATED_SECTION_ICON_COLORS.bed} />}
        />
        {showBed ? (
          <PlantCreatedExpandedSection>{bedFields.map(renderField)}</PlantCreatedExpandedSection>
        ) : null}
      </>
    );
  },
);
