import React from "react";
import { Flex, Input, Radio, type InputProps } from "antd";
import { Field, type FieldProps } from "formik";

import { ELengthUnit, ESmellLevel, ETdsUnit, ETemperatureUnit } from "@/enums";

import styles from "./NoteField.module.scss";

interface INoteFieldProps {
  placeholder: string;
  icon: React.ReactElement;
  fieldName: string;

  radioGroup?: {
    defaultOption?:
      | ETdsUnit
      | ELengthUnit
      | ETemperatureUnit
      | ESmellLevel
      | string;
    options: [
      string,
      ELengthUnit | ETdsUnit | ETemperatureUnit | ESmellLevel | string
    ][];
  };
  withInput?: boolean;
  inputProps?: InputProps;
}

export const NoteField: React.FC<INoteFieldProps> = ({
  fieldName,
  placeholder,
  icon,
  radioGroup,
  withInput = true,
  inputProps = {},
}) => {
  const defaultOpt =
    radioGroup?.defaultOption ||
    (radioGroup && Object.values(radioGroup.options)[0]);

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
          <Field name={fieldName}>
            {({ form, field }: FieldProps) => {
              console.log("form - field", field);
              return (
                <Input
                  placeholder={placeholder}
                  // style={{
                  //   height: "30px",
                  // }}
                  value={field.value}
                  onChange={(e) =>
                    form.setFieldValue(fieldName, e.target.value)
                  }
                  {...inputProps}
                />
              );
            }}
          </Field>
        )}
        {radioGroup && (
          <Radio.Group
            onChange={console.log}
            defaultValue={defaultOpt}
            size="small"
          >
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
