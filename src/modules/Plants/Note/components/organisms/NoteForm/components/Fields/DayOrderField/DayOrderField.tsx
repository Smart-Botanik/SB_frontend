import React from "react";

import { Input } from "antd";
import { useField, useFormikContext } from "formik";

import { OrderField } from "../OrderField";

interface IDayOrderFieldProps {
  name: string;
  disabled?: boolean;
}

export const DayOrderField: React.FC<IDayOrderFieldProps> = ({ name, disabled }) => {
  const { setFieldValue, isSubmitting } = useFormikContext();
  const [field] = useField(name);

  return (
    <OrderField
      element={
        <Input
          disabled={isSubmitting || disabled}
          color="green"
          id="dayOrder"
          name={field.name}
          placeholder="№ День "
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
      title="День:"
    />
  );
};
