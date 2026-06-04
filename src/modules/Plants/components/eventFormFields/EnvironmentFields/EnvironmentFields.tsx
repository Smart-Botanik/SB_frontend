import React from "react";

import { Flex, Form as AntdForm, InputNumber } from "antd";
import { useField } from "formik";

interface NumberFieldProps {
  fieldName: string;
  label: string;
  placeholder: string;
  disabled?: boolean;
  min?: number;
  max?: number;
  step?: number;
}

const NumberField: React.FC<NumberFieldProps> = ({
  fieldName,
  label,
  placeholder,
  disabled,
  min,
  max,
  step,
}) => {
  const [field, , helpers] = useField<number | string | undefined>(fieldName);

  return (
    <AntdForm.Item label={label} style={{ marginBottom: 8 }}>
      <InputNumber
        value={field.value}
        placeholder={placeholder}
        min={min}
        max={max}
        step={step}
        size="small"
        style={{ width: "100%" }}
        disabled={disabled}
        onChange={value => helpers.setValue(value ?? undefined)}
      />
    </AntdForm.Item>
  );
};

interface EnvironmentFieldProps {
  fieldName: string;
  disabled?: boolean;
}

export const Temperature: React.FC<EnvironmentFieldProps> = ({ fieldName, disabled }) => (
  <NumberField
    fieldName={fieldName}
    label="Температура (°C)"
    placeholder="Температура"
    disabled={disabled}
    step={0.5}
  />
);

export const Humidity: React.FC<EnvironmentFieldProps> = ({ fieldName, disabled }) => (
  <NumberField
    fieldName={fieldName}
    label="Влажность (%)"
    placeholder="Влажность"
    disabled={disabled}
    min={0}
    max={100}
  />
);

export const Schedule: React.FC<EnvironmentFieldProps> = ({ fieldName, disabled }) => (
  <NumberField
    fieldName={fieldName}
    label="Свет (ч/день)"
    placeholder="График освещения"
    disabled={disabled}
    min={0}
    max={24}
  />
);

export const EnvironmentFieldsGroup: React.FC<{ disabled?: boolean }> = ({ disabled }) => (
  <Flex vertical gap={8}>
    <Temperature fieldName="temperature" disabled={disabled} />
    <Humidity fieldName="humidity" disabled={disabled} />
    <Schedule fieldName="lightSchedule" disabled={disabled} />
  </Flex>
);
