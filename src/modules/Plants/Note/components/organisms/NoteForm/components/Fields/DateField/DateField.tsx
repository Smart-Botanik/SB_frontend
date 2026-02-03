import React from "react";

import { DatePicker, Flex } from "antd";
import dayjs, { type Dayjs } from "dayjs";
import { useField, useFormikContext } from "formik";

import { AutofillDateButton } from "../../Autofill";

import { DATE_FORMAT, ISO_DATE_FORMAT } from "@/core/constants";

interface IDateFieldProps {
  name: string;
  placeholder?: string;
  disabled?: boolean;
}

export const DateField: React.FC<IDateFieldProps> = ({
  name,
  placeholder = "Добавить дату",
  disabled,
}) => {
  const { setFieldValue, isSubmitting } = useFormikContext();
  const [field] = useField(name);

  const handleChange = (date: Dayjs | null) => {
    if (date) {
      setFieldValue(name, date.format(ISO_DATE_FORMAT));
    } else {
      setFieldValue(name, undefined);
    }
  };

  const value = field.value ? dayjs(field.value, ISO_DATE_FORMAT) : null;

  return (
    <Flex vertical gap={4}>
      <DatePicker
        disabled={isSubmitting || disabled}
        format={DATE_FORMAT}
        id="dayDate"
        onChange={handleChange}
        placeholder={placeholder}
        size="middle"
        style={{ width: "100%" }}
        value={value}
      />
      <AutofillDateButton disabled={disabled} />
    </Flex>
  );
};
