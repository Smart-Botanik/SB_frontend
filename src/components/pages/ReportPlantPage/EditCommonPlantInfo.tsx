import React from "react";

import { Input } from "antd";
import { Field, type FieldProps, Formik, useFormikContext } from "formik";

import type { IPlant, IPlantCommonInfo } from "@/interfaces";

import st from "./EditCommonPlantInfo.module.scss";

interface IEditCommonPlantInfoProps {
  plant?: IPlantCommonInfo;
}

export const EditCommonPlantInfo: React.FC<IEditCommonPlantInfoProps> = () => {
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
        <div className={st.fieldWrapper}>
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
        <div className={st.fieldWrapper}>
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
