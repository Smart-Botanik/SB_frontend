import React from "react";

import { Button, Form as AntdForm, Input, Select } from "antd";
import { Field, Form, Formik } from "formik";

import type { ILocation } from "@/interfaces";
import type { ELocationStatus, ELocationType } from "@/interfaces";

const TYPE_OPTIONS: { value: ELocationType; label: string }[] = [
  { value: "indoor", label: "В помещении" },
  { value: "outdoor", label: "На улице" },
  { value: "greenhouse", label: "Теплица" },
];

const STATUS_OPTIONS: { value: ELocationStatus; label: string }[] = [
  { value: "active", label: "Активна" },
  { value: "archived", label: "В архиве" },
];

export interface ILocationFormValues {
  name: string;
  type?: ELocationType;
  status: ELocationStatus;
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
    type: location?.type,
    status: location?.status ?? "active",
    description: location?.description ?? "",
  };

  return (
    <Formik<ILocationFormValues>
      initialValues={initialValues}
      onSubmit={onSubmit}
      enableReinitialize
    >
      {({ values, handleSubmit, setFieldValue }) => (
        <Form
          onSubmit={e => {
            e.preventDefault();
            handleSubmit();
          }}
        >
          <AntdForm layout="vertical" style={{ maxWidth: 400 }} component={false}>
            <AntdForm.Item label="Название" required>
              <Field name="name">
                {({
                  field,
                }: {
                  field: {
                    value: string;
                    onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
                  };
                }) => (
                  <Input
                    {...field}
                    value={field.value}
                    onChange={e => setFieldValue("name", e.target.value)}
                    placeholder="Например: Гроубокс №1"
                    disabled={isLoading}
                  />
                )}
              </Field>
            </AntdForm.Item>
            <AntdForm.Item label="Тип">
              <Select
                value={values.type}
                onChange={v => setFieldValue("type", v)}
                placeholder="Выберите тип"
                allowClear
                style={{ width: "100%" }}
                disabled={isLoading}
                options={TYPE_OPTIONS}
              />
            </AntdForm.Item>
            <AntdForm.Item label="Статус">
              <Select
                value={values.status}
                onChange={v => setFieldValue("status", v)}
                style={{ width: "100%" }}
                disabled={isLoading}
                options={STATUS_OPTIONS}
              />
            </AntdForm.Item>
            <AntdForm.Item label="Описание">
              <Input.TextArea
                value={values.description}
                onChange={e => setFieldValue("description", e.target.value)}
                placeholder="Заметки о помещении"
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
