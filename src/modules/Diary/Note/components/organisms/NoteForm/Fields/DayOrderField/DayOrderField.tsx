import React from "react";

import { Input } from "antd";
import { useField, useFormikContext } from "formik";

import { OrderField } from "../OrderField";

interface IDayOrderFieldProps {
  name: string;
}

export const DayOrderField: React.FC<IDayOrderFieldProps> = ({ name }) => {
  const { setFieldValue, isSubmitting } = useFormikContext();
  const [field] = useField(name);

  return (
    <OrderField
      element={
        <Input
          disabled={isSubmitting}
          color="green"
          name={field.name}
          placeholder="№ День "
          size="small"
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
