import React from "react";

import { PlantCreatedDatePeriodFields } from "./PlantCreatedDatePeriodFields";
import { PlantCreatedGroupCard } from "./PlantCreatedGroupCard";
import { PlantCreatedPotBedFields } from "./PlantCreatedPotBedFields";
import type { PlantCreatedRegistryFieldsProps } from "./plantCreatedRegistryFieldRender";

export type PlantCreatedSetupFieldsProps = PlantCreatedRegistryFieldsProps;

/** @deprecated Используйте отдельные секции в модалке (DatePeriod / PotBed). */
export const PlantCreatedSetupFields: React.FC<PlantCreatedSetupFieldsProps> = props => (
  <>
    <PlantCreatedGroupCard title="Дата посадки">
      <PlantCreatedDatePeriodFields {...props} />
    </PlantCreatedGroupCard>
    <PlantCreatedGroupCard title="Горшок и грядка">
      <PlantCreatedPotBedFields {...props} />
    </PlantCreatedGroupCard>
  </>
);
