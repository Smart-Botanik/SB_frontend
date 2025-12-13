import React from "react";

import { DatePicker } from "antd";
import dayjs, { type Dayjs } from "dayjs";
import { useField, useFormikContext } from "formik";

import { DATE_FORMAT } from "@/core/constants";

interface IDateFieldProps {
  name: string;
  placeholder?: string;
}

export const DateField: React.FC<IDateFieldProps> = ({ name, placeholder = "Добавить дату" }) => {
  const { setFieldValue, isSubmitting } = useFormikContext();
  const [field] = useField(name);

  const handleChange = (date: Dayjs | null) => {
    if (date) {
      setFieldValue(name, date.format(DATE_FORMAT));
    } else {
      setFieldValue(name, undefined);
    }
  };

  const value = field.value ? dayjs(field.value, DATE_FORMAT) : null;

  return (
    <DatePicker
      disabled={isSubmitting}
      format={DATE_FORMAT}
      onChange={handleChange}
      placeholder={placeholder}
      size="small"
      style={{ width: "100%" }}
      value={value}
    />
  );
};


