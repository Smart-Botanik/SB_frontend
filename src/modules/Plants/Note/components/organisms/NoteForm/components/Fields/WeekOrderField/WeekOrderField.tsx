import React from "react";

import { Select } from "antd";
import { useField, useFormikContext } from "formik";

import { OrderField } from "../OrderField";

interface IWeekOrderFieldProps {
  name: string;
  disabled?: boolean;
}

export const WeekOrderField: React.FC<IWeekOrderFieldProps> = ({ name, disabled }) => {
  const { setFieldValue, isSubmitting } = useFormikContext();
  const [field] = useField(name);

  return (
    <OrderField
      title="Неделя:"
      element={
        <Select
          disabled={isSubmitting || disabled}
          id="weekOrder"
          defaultValue="1"
          value={field.value}
          size="middle"
          style={{ width: 180 }}
          onChange={value => {
            setFieldValue(field.name, value);
          }}
          options={Array.from({ length: 30 }).map((_, i) => ({
            id: i,
            value: i + 1 + "",
            label: `Неделя: ${i + 1}`,
          }))}
        />
      }
    />
  );
};
