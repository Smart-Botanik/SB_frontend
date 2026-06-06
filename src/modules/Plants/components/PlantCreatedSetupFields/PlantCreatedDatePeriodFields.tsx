import React, { useState } from "react";

import { createDefaultFieldInput } from "@growing/contracts";
import { CalendarOutlined } from "@ant-design/icons";
import { observer } from "mobx-react-lite";

import { PLANT_CREATED_DATE_PERIOD_FIELD_IDS } from "@/core/constants/plantCreatedRegistry";

import { PlantCreatedExpandedSection } from "./PlantCreatedExpandedSection";
import {
  createPlantCreatedFieldRenderer,
  isRegistryFieldFilled,
  usePlantCreatedRegistrySection,
  type PlantCreatedRegistrySectionProps,
} from "./plantCreatedRegistryFieldRender";
import {
  PlantCreatedCalendarMinusIcon,
  PLANT_CREATED_SECTION_ICON_COLORS,
  PlantCreatedSectionToggleButton,
} from "./PlantCreatedSectionToggleButton";

export type PlantCreatedDatePeriodFieldsProps = PlantCreatedRegistrySectionProps;

export const PlantCreatedDatePeriodFields: React.FC<PlantCreatedDatePeriodFieldsProps> = observer(
  ({ enabled = true, disabled = false, sessionScope }) => {
    const { sectionFields, fieldInputs, fieldErrors, setFieldValue, isLoading } =
      usePlantCreatedRegistrySection(enabled, PLANT_CREATED_DATE_PERIOD_FIELD_IDS, sessionScope);
    const renderField = createPlantCreatedFieldRenderer({
      fieldInputs,
      fieldErrors,
      disabled: disabled || isLoading,
      onChange: setFieldValue,
    });

    const [showDatePeriod, setShowDatePeriod] = useState(() =>
      PLANT_CREATED_DATE_PERIOD_FIELD_IDS.some(id => isRegistryFieldFilled(fieldInputs, id)),
    );

    const toggleDatePeriod = () => {
      if (showDatePeriod) {
        for (const field of sectionFields) {
          setFieldValue(field.fieldId, createDefaultFieldInput(field));
        }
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
          disabled={disabled || isLoading}
          icon={
            <CalendarOutlined
              style={{ fontSize: 18, color: PLANT_CREATED_SECTION_ICON_COLORS.datePeriod }}
            />
          }
          removeIcon={
            <PlantCreatedCalendarMinusIcon color={PLANT_CREATED_SECTION_ICON_COLORS.datePeriod} />
          }
        />
        {showDatePeriod ? (
          <PlantCreatedExpandedSection>
            {sectionFields.map(renderField)}
          </PlantCreatedExpandedSection>
        ) : null}
      </>
    );
  },
);
