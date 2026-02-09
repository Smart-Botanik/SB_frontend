import React from "react";

import { Flex, Select, Typography } from "antd";
import { useField, useFormikContext } from "formik";

import { OrderField } from "../OrderField";

import { PeriodTag } from "@/core/components/atoms";
import { periodTranslations } from "@/core/constants";
import { EPeriod } from "@/core/enums";

interface IPeriodFieldProps {
  name: string;
  disabled?: boolean;
}

export const PeriodField: React.FC<IPeriodFieldProps> = ({ name, disabled }) => {
  const { setFieldValue, isSubmitting } = useFormikContext();
  const [field] = useField(name);

  return (
    <OrderField
      element={
        <Select
          disabled={isSubmitting || disabled}
          id="period"
          size="middle"
          style={{ width: 180 }}
          value={field.value}
          onChange={value => {
            setFieldValue(field.name, value);
          }}
          labelRender={({ value, label }) => {
            return <PeriodTag color={value as EPeriod}>{label}</PeriodTag>;
          }}
          optionRender={({ label, value }) => {
            return <PeriodTag color={value as EPeriod}>{label}</PeriodTag>;
          }}
          options={Object.values(EPeriod).map(period => ({
            value: period,
            label: periodTranslations[period as EPeriod],
          }))}
        />
      }
      title="Период:"
    />
  );
};
