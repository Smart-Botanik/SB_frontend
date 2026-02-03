import React, { useMemo } from "react";

import { Flex, Input, Radio, type InputProps } from "antd";
import { useField, useFormikContext } from "formik";

import styles from "./NoteField.module.scss";

import { ELengthUnit, ESmellLevel, ETdsUnit, ETemperatureUnit } from "@/core/enums";

interface INoteFieldProps {
  placeholder: string;
  icon: React.ReactElement;
  fieldName: string;
  inputId?: string;

  radioGroup?: {
    defaultOption?: ETdsUnit | ELengthUnit | ETemperatureUnit | ESmellLevel | string;
    options: [string, ELengthUnit | ETdsUnit | ETemperatureUnit | ESmellLevel | string][];
  };
  withInput?: boolean;
  inputProps?: InputProps;
  disabled?: boolean;
}

export const NoteField: React.FC<INoteFieldProps> = ({
  fieldName,
  placeholder,
  icon,
  inputId,
  radioGroup,
  withInput = true,
  inputProps = {},
  disabled,
}) => {
  const [field] = useField(fieldName);
  const { setFieldValue } = useFormikContext();
  const value = useMemo(() => field.value || "", [field.value]);

  const defaultOpt =
    radioGroup?.defaultOption || (radioGroup && Object.values(radioGroup.options)[0]);

  return (
    <Flex vertical={false} align="center" gap={12}>
      <div className={styles.icon}>{icon}</div>
      <Flex
        vertical
        justify="start"
        align="start"
        gap={4}
        style={{
          width: "100%",
        }}
      >
        {withInput && (
          <Input
            id={inputId}
            placeholder={placeholder}
            value={value}
            onChange={e => setFieldValue(fieldName, e.target.value)}
            disabled={disabled}
            {...inputProps}
          />
        )}
        {radioGroup && (
          <Radio.Group onChange={console.log} defaultValue={defaultOpt} size="small">
            {radioGroup.options.map(([key, value]) => (
              <Radio.Button key={value} value={value}>
                {key}
              </Radio.Button>
            ))}
          </Radio.Group>
        )}
      </Flex>
    </Flex>
  );
};
