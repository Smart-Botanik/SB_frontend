import React from "react";

import { Input } from "antd";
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
        <Input
          disabled={isSubmitting || disabled}
          id="weekOrder"
          name={field.name}
          placeholder="№ Неделя"
          size="small"
          type="number"
          min={1}
          step={1}
          value={field.value}
          onChange={({ target: { value } }: React.ChangeEvent<HTMLInputElement>) =>
            setFieldValue(field.name, value)
          }
        />
      }
    />
  );
};
