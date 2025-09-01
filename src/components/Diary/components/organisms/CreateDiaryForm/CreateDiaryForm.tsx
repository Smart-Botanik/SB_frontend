import React from "react";
import {
  Button,
  Divider,
  Input as AntdInput,
  Alert,
  Form as AntdForm,
} from "antd";
import { Form, Formik, Field, type FieldProps } from "formik";
import classNames from "classnames";
import dayjs from "dayjs";

import { Input, RoomTypeSelect } from "@/molecules";
import { AddPlantBar } from "../AddPlantBar";
import { AddGrowTentBar } from "../AddGrowTentBar";
import { AddLampsBar } from "../AddLampsBar";
import { AddVentilationBar } from "../AddVentilationBar";
import { AddAirFilter } from "../AddAirFilter";
import { AddSubstrateBar } from "../AddSubstrateBar";

import { WateringTypeSelect } from "../../molecules";

import { useCreatingDiary, useFeatureFlag } from "@/hooks";

import styles from "./CreateDiaryForm.module.scss";

import type { IDiary } from "@/interfaces";

interface ICreateDiaryFormProps {
  // isLoading: boolean;
  // isFailed?: boolean;
  diary?: IDiary;
  // editMode?: boolean;

  // onSubmit?: (values: ICreatePlantForm | IPlant) => void;
  // onClose?: () => void;
}

export const CreateDiaryForm: React.FC<ICreateDiaryFormProps> = ({ diary }) => {
  const {
    isCreating: isLoading,
    isCreatingFailed: isFailed,
    createDiary,
  } = useCreatingDiary();
  const extended = useFeatureFlag("extendedDiaryFields");

  return (
    <Formik
      onSubmit={createDiary}
      enableReinitialize
      initialValues={
        diary ||
        ({
          created: dayjs(new Date()).format(),
        } as IDiary)
      }
    >
      {({ setFieldValue, handleSubmit }) => {
        return (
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
                        onChange={({ target: { value } }) =>
                          setFieldValue("title", value)
                        }
                      />
                    )}
                  </Field>
                </AntdForm.Item>
              </div>
              <div className={styles.formFieldWrapper}>
                <AntdForm.Item
                  label="Растения: "
                  layout="vertical"
                  rules={[{ required: true }]}
                >
                  <AddPlantBar />
                </AntdForm.Item>
              </div>
              <div className={styles.formFieldWrapper}>
                <AntdForm.Item label="Тип помещения: " layout="vertical">
                  <RoomTypeSelect />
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
                    <AntdForm.Item label="Лампы для веги: " layout="vertical">
                      <AddLampsBar />
                    </AntdForm.Item>
                  </div>
                  <div className={styles.formFieldWrapper}>
                    <AntdForm.Item label="Лампы для цвета: " layout="vertical">
                      <AddLampsBar />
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
                <AntdForm.Item
                  label="Способ полива: "
                  layout="vertical"
                  rules={[{ required: true }]}
                >
                  <WateringTypeSelect />
                </AntdForm.Item>
              </div>
              <div className={styles.formFieldWrapper}>
                <AntdForm.Item label="Субстрат: " layout="vertical">
                  <AddSubstrateBar />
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
                      onChange={({ target: { value } }) =>
                        setFieldValue("description", value)
                      }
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

              {/* <div className={css.formFieldWrapper}> */}
              {/* <Field name="created">
                  {({ field }: FieldProps) => (
                    <DatePicker
                      value={dayjs(field.value)}
                      onChange={(date) => {
                        date
                          ? setFieldValue("created", date)
                          : dayjs(new Date()).format();
                      }}
                      size="small"
                      format={DATE_FORMAT}
                    />
                  )}
                </Field> */}

              {/* <CommonTagSelectorContainer isLoading={isLoading} /> */}
              {/* </div> */}
              <Divider
                style={{
                  margin: "12px 0",
                }}
              />
              <div
                className={classNames(
                  styles.formFieldWrapper,
                  styles.actionWrappers
                )}
              >
                <Button
                  disabled={isLoading}
                  size="middle"
                  type="primary"
                  htmlType="submit"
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

            {isFailed && (
              <div>
                <Divider />
                <Alert message="Ошибка, попробуйте снова" type="error" />
              </div>
            )}
          </Form>
        );
      }}
    </Formik>
  );
};
