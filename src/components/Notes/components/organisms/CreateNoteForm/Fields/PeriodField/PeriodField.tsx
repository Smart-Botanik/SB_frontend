import React from "react";

import { Flex, Select, Typography } from "antd";
import { useField, useFormikContext } from "formik";

import { PeriodTag } from "@/atoms";

import { OrderField } from "../OrderField";

import { periodTranslations } from "@/constants";
import { EPeriod } from "@/enums";

interface IPeriodFieldProps {
  name: string;
}

export const PeriodField: React.FC<IPeriodFieldProps> = ({ name }) => {
  const { setFieldValue, isSubmitting } = useFormikContext();
  const [field] = useField(name);

  return (
    <OrderField
      element={
        <Select
          disabled={isSubmitting}
          size="small"
          style={{ width: 180 }}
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
            label: periodTranslations[period],
          }))}
        />
      }
      title="Период:"
    />
  );
};
