import React from "react";

import { Button, Divider, Input as AntdInput, Alert, Form as AntdForm, Select } from "antd";
import classNames from "classnames";
import { Form, Formik, Field, type FieldProps } from "formik";

import { AddAirFilter } from "../AddAirFilter";
import { AddGrowTentBar } from "../AddGrowTentBar";
import { AddVentilationBar } from "../AddVentilationBar";

import styles from "./DiaryForm.module.scss";

import type { ICreateDiaryForm, IDiary, ILocation } from "@/interfaces";

import { Input } from "@/core/components";
import { useCleanPlantsQuery, useReadActiveLocationsQuery } from "@/core/api";
import { useFeatureFlag } from "@/core/hooks";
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
  plantId: undefined,
  plantName: "",
  title: "",
  description: "",
});

export const DiaryForm: React.FC<DiaryFormProps> = ({ diary, isFailed, isLoading, onSubmit }) => {
  const extended = useFeatureFlag("extendedDiaryFields");
  const initialValues = diary ? mapDiaryToFormValues(diary) : getDefaultValues();
  const { data: plants = [] } = useCleanPlantsQuery();
  const { data: activeLocations = [] } = useReadActiveLocationsQuery();
  const locationOptions = activeLocations.map((loc: ILocation) => ({
    value: loc.id,
    label: loc.name,
  }));
  const plantOptions = plants.map(p => ({ value: p.id, label: p.name }));

  return (
    <Formik<ICreateDiaryForm> onSubmit={onSubmit} enableReinitialize initialValues={initialValues}>
      {({ setFieldValue, handleSubmit, values }) => {
        return (
          <Form onSubmit={handleSubmit}>
            {/* <RoomTypeWatcher /> */}
            <div className={styles.form}>
              <div className={styles.formFieldWrapper}>
                <AntdForm.Item label="Растение: " layout="vertical">
                  <Select
                    value={values.plantId}
                    onChange={(id: string) => {
                      setFieldValue("plantId", id);
                      setFieldValue("plantName", "");
                    }}
                    placeholder="Выберите растение"
                    allowClear
                    style={{ width: "100%" }}
                    disabled={isLoading}
                    options={plantOptions}
                  />
                </AntdForm.Item>
              </div>
              {!values.plantId ? (
                <div className={styles.formFieldWrapper}>
                  <AntdForm.Item label="Новое растение (если нет в списке): " layout="vertical">
                    <Field name="plantName">
                      {({ field }: FieldProps) => (
                        <Input
                          id="plant-name-input"
                          color="green"
                          placeholder="Введите название растения"
                          size="small"
                          disabled={isLoading}
                          error={isFailed}
                          value={field.value}
                          onChange={({ target: { value } }) => setFieldValue("plantName", value)}
                        />
                      )}
                    </Field>
                  </AntdForm.Item>
                </div>
              ) : null}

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
              {extended && (
                <>
                  <div className={styles.formFieldWrapper}>
                    <AntdForm.Item label="Гроутент: " layout="vertical">
                      <AddGrowTentBar />
                    </AntdForm.Item>
                  </div>

                  <div className={styles.formFieldWrapper}>
                    <AntdForm.Item label="Вентиляторы: " layout="vertical">
                      <AddVentilationBar />
                    </AntdForm.Item>
                  </div>

                  <div className={styles.formFieldWrapper}>
                    <AntdForm.Item label="Фильтр воздуха: " layout="vertical">
                      <AddAirFilter />
                    </AntdForm.Item>
                  </div>
                </>
              )}
              {/* <div className={styles.formFieldWrapper}>
              <AntdForm.Item label="Субстрат: " layout="vertical">
                <AddSubstrateBar fieldName="substrates" disabled={isLoading} />
              </AntdForm.Item>
            </div> */}
              <div className={styles.formFieldWrapper}>
                <AntdForm.Item label="Описание: " layout="vertical">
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
              {/* <Divider /> */}
              {/* <Field name="photos">
                {({ field }: FieldProps) => (
                  <div className={css.formFieldWrapper}>
                    <PhotoController
                      onChange={(photos) => setFieldValue("photos", photos)}
                      photos={field.value}
                      disabled={isLoading}
                    />
                  </div>
                )}
              </Field> */}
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
};
