import React from "react";

import { Input } from "antd";
import { useField, useFormikContext } from "formik";

import styles from "./DescriptionField.module.scss";

interface IDescriptionFieldProps {
  name: string;
}

export const DescriptionField: React.FC<IDescriptionFieldProps> = ({ name }) => {
  const { setFieldValue, isSubmitting } = useFormikContext();
  const [field] = useField(name);

  return (
    <Input.TextArea
      {...field}
      className={styles.descriptionInput}
      disabled={isSubmitting}
      rows={4}
      placeholder="Введите описание"
      value={field.value}
      onChange={e => setFieldValue(field.name, e.target.value)}
    />
  );
};
