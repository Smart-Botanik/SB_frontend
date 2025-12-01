import React from "react";

import { Input } from "antd";
import { Field, type FieldProps, useFormikContext } from "formik";

import styles from "./EditCommonDiaryInfo.module.scss";

import type { IDiaryCommonInfo } from "@/interfaces";


interface IEditCommonDiaryInfoProps {
  diary?: IDiaryCommonInfo;
}

export const EditCommonDiaryInfo: React.FC<IEditCommonDiaryInfoProps> = () => {
  const { setFieldValue } = useFormikContext();

  return (
    <div
      style={{
        width: "100%",
      }}
    >
      <div
        style={{
          display: "flex",
          width: "60%",
          flexDirection: "column",
        }}
      >
        <div className={styles.fieldWrapper}>
          <Field name="title">
            {({ field }: FieldProps) => (
              <Input
                placeholder="Введите заголовок"
                size="large"
                // disabled={isLoading}
                // error={isFailed}
                value={field.value}
                onChange={({ target: { value } }) =>
                  setFieldValue("title", value)
                }
              />
            )}
          </Field>
        </div>
        <div className={styles.fieldWrapper}>
          <Field name="description">
            {({ field }: FieldProps) => (
              <Input.TextArea
                placeholder="Введите заголовок"
                size="large"
                // disabled={isLoading}
                // error={isFailed}
                rows={6}
                value={field.value}
                onChange={({ target: { value } }) =>
                  setFieldValue("description", value)
                }
              />
            )}
          </Field>
        </div>
      </div>
    </div>
  );
};
