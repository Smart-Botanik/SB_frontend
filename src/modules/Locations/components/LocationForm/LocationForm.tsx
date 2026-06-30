import React from "react";

import { Button, Form as AntdForm, Input } from "antd";
import { Field, Form, Formik } from "formik";

import type { EWateringType } from "@/core/enums";
import type { ILocation } from "@/interfaces";
import type { ELocationStatus } from "@/interfaces";

import { WateringTypeSelect } from "@/modules/Diary/components/molecules/WateringTypeSelect";

export interface ILocationFormValues {
  name: string;
  status: ELocationStatus;
  wateringType?: EWateringType;
  description?: string;
}

interface LocationFormProps {
  location?: ILocation | null;
  isLoading?: boolean;
  onSubmit: (values: ILocationFormValues) => void | Promise<void>;
}

export const LocationForm: React.FC<LocationFormProps> = ({ location, isLoading, onSubmit }) => {
  const initialValues: ILocationFormValues = {
    name: location?.name ?? "",
    status: location?.status ?? "active",
    wateringType: location?.wateringType,
    description: location?.description ?? "",
  };

  const validate = (values: ILocationFormValues) => {
    const errors: Partial<Record<keyof ILocationFormValues, string>> = {};
    if (!values.name?.trim()) {
      errors.name = "Укажите название";
    }
    return errors;
  };

  return (
    <Formik<ILocationFormValues>
      initialValues={initialValues}
      validate={validate}
      onSubmit={onSubmit}
      enableReinitialize
    >
      {({ handleSubmit, setFieldValue, values, errors, touched, submitCount }) => (
        <Form
          onSubmit={e => {
            e.preventDefault();
            handleSubmit();
          }}
        >
          <AntdForm layout="vertical" style={{ maxWidth: 400 }} component={false}>
            <AntdForm.Item
              label="Название"
              required
              validateStatus={errors.name && (touched.name || submitCount > 0) ? "error" : undefined}
              help={errors.name && (touched.name || submitCount > 0) ? errors.name : undefined}
            >
              <Field name="name">
                {({ field }: { field: { value: string } }) => (
                  <Input
                    {...field}
                    value={field.value}
                    onChange={e => setFieldValue("name", e.target.value)}
                    placeholder="Например: Дача, Парник, Задний двор"
                    disabled={isLoading}
                  />
                )}
              </Field>
            </AntdForm.Item>
            <AntdForm.Item label="Способ полива">
              <WateringTypeSelect fieldName="wateringType" disabled={isLoading} />
            </AntdForm.Item>
            <AntdForm.Item label="Описание">
              <Input.TextArea
                value={values.description}
                onChange={e => setFieldValue("description", e.target.value)}
                placeholder="Заметки о месте"
                rows={3}
                disabled={isLoading}
              />
            </AntdForm.Item>
            <AntdForm.Item>
              <Button type="primary" htmlType="submit" loading={isLoading}>
                {location ? "Сохранить" : "Создать"}
              </Button>
            </AntdForm.Item>
          </AntdForm>
        </Form>
      )}
    </Formik>
  );
};
