import { observer } from "mobx-react-lite";
import React from "react";

import { Button, Divider, Input as AntdInput, Alert, Form as AntdForm, Select } from "antd";
import classNames from "classnames";
import { Form, Formik, Field, type FieldProps } from "formik";

import { AddAirFilter } from "../AddAirFilter";
import { AddGrowTentBar } from "../AddGrowTentBar";
import { AddVentilationBar } from "../AddVentilationBar";

import styles from "./DiaryForm.module.scss";

import type { ICreateDiaryForm, IDiary, ILocation } from "@/interfaces";

import { useActiveLocations } from "@/core/hooks";
import { Input } from "@/core/components";
import { mapDiaryToFormValues } from "@/core/utils";

interface DiaryFormProps {
  diary?: IDiary;
  isFailed?: boolean;
  isLoading?: boolean;
  onSubmit: (values: ICreateDiaryForm) => void;
}

const getDefaultValues = (): ICreateDiaryForm => ({
  locations: [],
  // substrates: [],
  title: "",
  description: "",
});

const validateDiaryForm = (values: ICreateDiaryForm) => {
  const errors: Partial<Record<keyof ICreateDiaryForm, string>> = {};
  if (!values.description?.trim()) {
    errors.description = "Введите описание — для дневника нужен текст (поле body в API).";
  }
  return errors;
};

export const DiaryForm = observer(({ diary, isFailed, isLoading, onSubmit }: DiaryFormProps) => {
  const initialValues = diary ? mapDiaryToFormValues(diary) : getDefaultValues();
  const { locations: activeLocations } = useActiveLocations();
  const locationOptions = activeLocations.map((loc: ILocation) => ({
    value: loc.id,
    label: loc.name,
  }));

  return (
    <Formik<ICreateDiaryForm>
      onSubmit={onSubmit}
      validate={validateDiaryForm}
      enableReinitialize
      initialValues={initialValues}
    >
      {({ setFieldValue, handleSubmit, values, errors, touched }) => {
        return (
          <Form onSubmit={handleSubmit}>
            {/* <RoomTypeWatcher /> */}
            <div className={styles.form}>
              <div className={styles.formFieldWrapper}>
                <AntdForm.Item label="Заголовок: " layout="vertical">
                  <Field name="title">
                    {({ field }: FieldProps) => (
                      <Input
                        id="diary-title-input"
                        color="green"
                        placeholder="Введите заголовок"
                        size="small"
                        disabled={isLoading}
                        error={isFailed}
                        value={field.value}
                        onChange={({ target: { value } }) => setFieldValue("title", value)}
                      />
                    )}
                  </Field>
                </AntdForm.Item>
              </div>
              <div className={styles.formFieldWrapper}>
                <AntdForm.Item label="Локации: " layout="vertical">
                  <Select
                    mode="multiple"
                    value={(values.locations ?? []).map(l => l.id)}
                    onChange={(ids: string[]) => {
                      const nextLocations = ids
                        .map(id => activeLocations.find(l => l.id === id))
                        .filter((l): l is ILocation => !!l);
                      setFieldValue("locations", nextLocations);
                    }}
                    placeholder="Выберите локации"
                    allowClear
                    style={{ width: "100%" }}
                    disabled={isLoading}
                    options={locationOptions}
                  />
                </AntdForm.Item>
              </div>
              <div className={styles.formFieldWrapper}>
                <AntdForm.Item
                  label="Описание: "
                  layout="vertical"
                  validateStatus={
                    touched.description && errors.description ? "error" : undefined
                  }
                  help={touched.description && errors.description ? errors.description : undefined}
                >
                  <Field name="description">
                    {({ field }: FieldProps) => (
                      <AntdInput.TextArea
                        id="diary-description-textarea"
                        rows={5}
                        disabled={isLoading}
                        size="small"
                        placeholder="Введите описание"
                        value={field.value}
                        onChange={({ target: { value } }) => setFieldValue("description", value)}
                        className={styles.descriptionInput}
                      />
                    )}
                  </Field>
                </AntdForm.Item>
              </div>
              <Divider
                style={{
                  margin: "12px 0",
                }}
              />
              <div className={classNames(styles.formFieldWrapper, styles.actionWrappers)}>
                <Button
                  id="diary-submit-btn"
                  disabled={isLoading}
                  size="small"
                  type="primary"
                  htmlType="submit"
                  className={styles.actionButton}
                >
                  {/* {editMode ? 'Редактивовать' : 'Создать'} */}
                  Сохранить
                </Button>
                {/* {onClose && (
                  <Button
                    disabled={isLoading}
                    size="middle"
                    onClick={onClose}
                    style={{
                      marginLeft: '8px',
                    }}
                  >
                    Отменить
                  </Button>
                )} */}
              </div>
            </div>

            {isFailed ? (
              <div>
                <Divider />
                <Alert message="Ошибка, попробуйте снова" type="error" />
              </div>
            ) : null}
          </Form>
        );
      }}
    </Formik>
  );
});
