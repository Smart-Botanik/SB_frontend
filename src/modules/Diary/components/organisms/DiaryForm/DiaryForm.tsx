import React, { useEffect } from "react";

import { Button, Divider, Input as AntdInput, Alert, Form as AntdForm } from "antd";
import classNames from "classnames";
import { Form, Formik, Field, type FieldProps, useFormikContext } from "formik";

import { WateringTypeSelect } from "../../molecules";
import { AddAirFilter } from "../AddAirFilter";
import { AddGrowTentBar } from "../AddGrowTentBar";
import { AddLampsBar } from "../AddLampsBar";
import { AddPlantBar } from "../AddPlantBar";
// import { AddSubstrateBar } from "../AddSubstrateBar";
import { AddVentilationBar } from "../AddVentilationBar";

import styles from "./DiaryForm.module.scss";

import type { ICreateDiaryForm, IDiary } from "@/interfaces";

import { Input, RoomTypeSelect } from "@/core/components";
import { ERoomType } from "@/core/enums";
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
  // substrates: [],
  title: "",
  description: "",
  roomType: undefined,
  wateringType: undefined,
});

const mapDiaryToFormValues = ({
  bloomLamps,
  vegetationLamps,
  // plants, // Не маппим plants, т.к. в IDiary это IPlant[], а в ICreateDiaryForm это IProduct[]
  // substrates,
  title,
  description,
  wateringType,
  roomType,
}: Partial<IDiary>): ICreateDiaryForm => ({
  bloomLamps,
  vegetationLamps,
  plants: [], // При редактировании plants уже созданы, поэтому не передаем их в форму
  // substrates,
  title,
  description,
  wateringType,
  roomType,
});

const RoomTypeWatcher: React.FC = () => {
  const { values, setFieldValue } = useFormikContext<ICreateDiaryForm>();

  useEffect(() => {
    // Если roomType изменился на OUTDOOR, очищаем лампы
    if (values.roomType === ERoomType.OUTDOOR) {
      if (values.vegetationLamps && values.vegetationLamps.length > 0) {
        setFieldValue("vegetationLamps", []);
      }
      if (values.bloomLamps && values.bloomLamps.length > 0) {
        setFieldValue("bloomLamps", []);
      }
    }
  }, [values.roomType, setFieldValue, values.vegetationLamps, values.bloomLamps]);

  return null;
};

export const DiaryForm: React.FC<DiaryFormProps> = ({ diary, isFailed, isLoading, onSubmit }) => {
  const extended = useFeatureFlag("extendedDiaryFields");
  const initialValues = diary ? mapDiaryToFormValues(diary) : getDefaultValues();

  return (
    <Formik<ICreateDiaryForm> onSubmit={onSubmit} enableReinitialize initialValues={initialValues}>
      {({ setFieldValue, handleSubmit }) => {
        return (
          <Form onSubmit={handleSubmit}>
            <RoomTypeWatcher />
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
                <AntdForm.Item label="Тип помещения: " layout="vertical">
                  <RoomTypeSelect fieldName="roomType" disabled={isLoading} />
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
                <AntdForm.Item
                  label="Способ полива: "
                  layout="vertical"
                  rules={[{ required: true }]}
                >
                  <WateringTypeSelect fieldName="wateringType" disabled={isLoading} />
                </AntdForm.Item>
              </div>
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
                        rows={5}
                        disabled={isLoading}
                        placeholder="Введите описание"
                        value={field.value}
                        onChange={({ target: { value } }) => setFieldValue("description", value)}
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
        );
      }}
    </Formik>
  );
};
