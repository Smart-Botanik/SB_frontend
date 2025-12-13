import React from "react";

import { Select } from "antd";
import { useField, useFormikContext } from "formik";

import { OrderField } from "../OrderField";

interface IWeekOrderFieldProps {
  name: string;
}

export const WeekOrderField: React.FC<IWeekOrderFieldProps> = ({ name }) => {
  const { setFieldValue, isSubmitting } = useFormikContext();
  const [field] = useField(name);

  return (
    <OrderField
      title="Неделя:"
      element={
        <Select
          disabled={isSubmitting}
          defaultValue="1"
          size="small"
          style={{ width: 180 }}
          onChange={value => {
            setFieldValue(field.name, value);
          }}
          options={Array.from({ length: 30 }).map((_, i) => ({
            value: i + 1 + "",
            label: `Неделя: ${i + 1}`,
          }))}
        />
      }
    />
  );
};
