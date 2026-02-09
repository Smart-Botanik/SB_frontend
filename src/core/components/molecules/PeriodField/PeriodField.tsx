import React from "react";

import { Select } from "antd";
import { useField, useFormikContext } from "formik";

import { PeriodTag } from "@/core/components/atoms";
import { periodTranslations } from "@/core/constants";
import { EPeriod } from "@/core/enums";

interface IPeriodFieldProps {
  name: string;
  disabled?: boolean;
  id?: string;
  size?: "small" | "middle" | "large";
  style?: React.CSSProperties;
  className?: string;
  placeholder?: string;
}

export const PeriodField: React.FC<IPeriodFieldProps> = ({
  name,
  disabled,
  id = "period",
  size = "middle",
  style,
  className,
  placeholder = "Выберите период",
}) => {
  const { setFieldValue, isSubmitting } = useFormikContext();
  const [field] = useField(name);

  return (
    <Select
      disabled={isSubmitting || disabled}
      id={id}
      size={size}
      className={className}
      style={{ width: 180, ...style }}
      placeholder={placeholder}
      value={field.value}
      onChange={value => {
        setFieldValue(field.name, value);
      }}
      labelRender={({ value, label }) =>
        value ? <PeriodTag color={value as EPeriod}>{label}</PeriodTag> : null
      }
      optionRender={({ label, value }) => {
        return <PeriodTag color={value as EPeriod}>{label}</PeriodTag>;
      }}
      options={Object.values(EPeriod).map(period => ({
        value: period,
        label: periodTranslations[period as EPeriod],
      }))}
    />
  );
};
