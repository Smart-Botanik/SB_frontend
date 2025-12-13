import React from "react";

import {
  Button,
  Divider,
  Input as AntdInput,
  Alert,
  Form as AntdForm,
  DatePicker,
  Tooltip,
} from "antd";
import classNames from "classnames";
import dayjs from "dayjs";
import { Form, Formik, Field, type FieldProps } from "formik";

import { WateringTypeSelect } from "../../molecules";
import { AddAirFilter } from "../AddAirFilter";
import { AddGrowTentBar } from "../AddGrowTentBar";
import { AddLampsBar } from "../AddLampsBar";
import { AddPlantBar } from "../AddPlantBar";
import { AddSubstrateBar } from "../AddSubstrateBar";
import { AddVentilationBar } from "../AddVentilationBar";

import styles from "./DiaryForm.module.scss";

import type { ICreateDiaryForm, IDiary } from "@/interfaces";

import { Input, RoomTypeSelect } from "@/core/components";
import { DATE_FORMAT } from "@/core/constants";
import { useFeatureFlag } from "@/core/hooks";

interface DiaryFormProps {
  diary?: IDiary;
  isFailed?: boolean;
  isLoading?: boolean;
  onSubmit: (values: ICreateDiaryForm) => void;
}

const getDefaultValues = (): ICreateDiaryForm => ({
  bloomLamps: [],
  vegetationLamps: [],
  plants: [],
  substrates: [],
  title: "",
  description: "",
  roomType: undefined,
  wateringType: undefined,
});

const mapDiaryToFormValues = ({
  bloomLamps,
  vegetationLamps,
  plants,
  substrates,
  title,
  description,
  wateringType,
  roomType,
}: IDiary): ICreateDiaryForm => ({
  bloomLamps,
  vegetationLamps,
  plants,
  substrates,
  title,
  description,
  wateringType,
  roomType,
});

export const DiaryForm: React.FC<DiaryFormProps> = ({ diary, isFailed, isLoading, onSubmit }) => {
  const extended = useFeatureFlag("extendedDiaryFields");
  const initialValues = diary ? mapDiaryToFormValues(diary) : getDefaultValues();

  return (
    <Formik<ICreateDiaryForm> onSubmit={onSubmit} enableReinitialize initialValues={initialValues}>
      {({ setFieldValue, handleSubmit }) => (
        <Form onSubmit={handleSubmit}>
          <div className={styles.form}>
            <div className={styles.formFieldWrapper}>
              <AntdForm.Item label="Заголовок: " layout="vertical">
                <Field name="title">
                  {({ field }: FieldProps) => (
                    <Input
                      color="green"
                      placeholder="Введите заголовок"
                      size="middle"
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
              <AntdForm.Item label="Растения: " layout="vertical" rules={[{ required: true }]}>
                <AddPlantBar fieldName="plants" disabled={isLoading} />
              </AntdForm.Item>
            </div>
            <div className={styles.formFieldWrapper}>
              <AntdForm.Item label="Лампы для веги: " layout="vertical">
                <AddLampsBar fieldName="vegetationLamps" disabled={isLoading} />
              </AntdForm.Item>
            </div>
            <div className={styles.formFieldWrapper}>
              <AntdForm.Item label="Лампы для цвета: " layout="vertical">
                <AddLampsBar fieldName="bloomLamps" disabled={isLoading} />
              </AntdForm.Item>
            </div>
            <div className={styles.formFieldWrapper}>
              <AntdForm.Item label="Тип помещения: " layout="vertical">
                <RoomTypeSelect fieldName="roomType" disabled={isLoading} />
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

            <div className={styles.formFieldWrapper}>
              <AntdForm.Item label="Способ полива: " layout="vertical" rules={[{ required: true }]}>
                <WateringTypeSelect fieldName="wateringType" disabled={isLoading} />
              </AntdForm.Item>
            </div>
            <div className={styles.formFieldWrapper}>
              <AntdForm.Item label="Субстрат: " layout="vertical">
                <AddSubstrateBar fieldName="substrates" disabled={isLoading} />
              </AntdForm.Item>
            </div>
            <div className={styles.formFieldWrapper}>
              <Field name="description">
                {({ field }: FieldProps) => (
                  <AntdInput.TextArea
                    rows={5}
                    disabled={isLoading}
                    placeholder="Введите описание"
                    value={field.value}
                    onChange={({ target: { value } }) => setFieldValue("description", value)}
                  />
                )}
              </Field>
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

            <div className={styles.formFieldWrapper}>
              <Tooltip title="Добавление startedAt расширяет возможнсти к предзаполнению">
                <Field name="startedAt">
                  {({ field }: FieldProps) => (
                    <DatePicker
                      placeholder="Дата начала дневника"
                      value={dayjs(field.value)}
                      onChange={date => {
                        if (date) {
                          setFieldValue("startedAt", date);
                        } else {
                          setFieldValue("startedAt", undefined);
                        }
                      }}
                      size="small"
                      format={DATE_FORMAT}
                    />
                  )}
                </Field>
              </Tooltip>
            </div>
            <Divider
              style={{
                margin: "12px 0",
              }}
            />
            <div className={classNames(styles.formFieldWrapper, styles.actionWrappers)}>
              <Button disabled={isLoading} size="middle" type="primary" htmlType="submit">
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
      )}
    </Formik>
  );
};
