import React from "react";

import { Input } from "antd";
import { useField, useFormikContext } from "formik";

import styles from "./DescriptionField.module.scss";

interface IDescriptionFieldProps {
  name: string;
  disabled?: boolean;
}

export const DescriptionField: React.FC<IDescriptionFieldProps> = ({ name, disabled }) => {
  const { setFieldValue, isSubmitting } = useFormikContext();
  const [field] = useField(name);

  return (
    <Input.TextArea
      {...field}
      id="note-description-textarea"
      className={styles.descriptionInput}
      disabled={isSubmitting || disabled}
      size="small"
      rows={4}
      placeholder="Введите описание"
      value={field.value}
      onChange={e => setFieldValue(field.name, e.target.value)}
    />
  );
};
