import React from "react";

import { Button, Divider, Alert, Form as AntdForm, DatePicker, InputNumber, Select } from "antd";
import classNames from "classnames";
import dayjs from "dayjs";
import { Form, Formik, Field, type FieldProps } from "formik";

import styles from "./PlantForm.module.scss";

import type { ICreatePlantForm, IPlant } from "@/interfaces";

import PlantIcon from "@/assets/plant_icon.svg?react";
import { Input } from "@/core/components";
import { DATE_FORMAT, ISO_DATE_FORMAT } from "@/core/constants";
import { EBrandCategory, EProductCategory, EPotType, EPeriod } from "@/core/enums";
import { ProductsBar } from "@/modules/Diary/components/organisms/ProductsBar";

interface PlantFormProps {
  plant?: IPlant;
  isFailed?: boolean;
  isLoading?: boolean;
  onSubmit: (values: ICreatePlantForm) => void;
  onCancel?: () => void;
}

const getDefaultValues = (): ICreatePlantForm => ({
  title: "",
  product: undefined,
  startedAt: undefined,
  potType: undefined,
  potSize: undefined,
  period: undefined,
  periodDays: undefined,
});

const mapPlantToFormValues = ({
  title,
  product,
  startedAt,
  potType,
  potSize,
  period,
  periodDays,
}: Partial<IPlant>): ICreatePlantForm => ({
  title,
  product,
  startedAt,
  potType,
  potSize,
  period,
  periodDays,
});

const potTypeOptions = [
  { label: "Гроу-мешок", value: EPotType.GROW_BAG },
  { label: "Air Pot", value: EPotType.AIR_POT },
  { label: "Стандартный", value: EPotType.STANDART },
  { label: "Пластиковый", value: EPotType.PLASTIC },
];

const periodOptions = [
  { label: "Проращивание", value: EPeriod.GERMINTATION },
  { label: "Вега", value: EPeriod.VEGA },
  { label: "Цветение", value: EPeriod.BLOOM },
  { label: "Урожай", value: EPeriod.HARVEST },
];

export const PlantForm: React.FC<PlantFormProps> = ({
  plant,
  isFailed,
  isLoading,
  onSubmit,
  onCancel,
}) => {
  const initialValues = plant ? mapPlantToFormValues(plant) : getDefaultValues();

  return (
    <Formik<ICreatePlantForm> onSubmit={onSubmit} enableReinitialize initialValues={initialValues}>
      {({ setFieldValue, handleSubmit, values }) => (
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
              <AntdForm.Item label="Продукт: " layout="vertical" rules={[{ required: true }]}>
                <ProductsBar
                  // mode="single"
                  onSelect={value => setFieldValue("product", value)}
                  addText="Добавить растение"
                  icon={<PlantIcon />}
                  productCategory={EProductCategory.SEED}
                  brandCategory={EBrandCategory.BREADER}
                  disabled={isLoading}
                />
              </AntdForm.Item>
            </div>

            <div className={styles.formFieldWrapper}>
              <AntdForm.Item label="Дата начала: " layout="vertical">
                <Field name="startedAt">
                  {({ field }: FieldProps) => (
                    <DatePicker
                      placeholder="Дата начала"
                      value={field.value ? dayjs(field.value) : null}
                      onChange={date => {
                        if (date) {
                          setFieldValue("startedAt", date.format(ISO_DATE_FORMAT));
                        } else {
                          setFieldValue("startedAt", undefined);
                        }
                      }}
                      size="middle"
                      format={DATE_FORMAT}
                      disabled={isLoading}
                      style={{ width: "100%" }}
                    />
                  )}
                </Field>
              </AntdForm.Item>
            </div>

            <div className={styles.formFieldWrapper}>
              <AntdForm.Item label="Тип горшка: " layout="vertical">
                <Field name="potType">
                  {({ field }: FieldProps) => (
                    <Select
                      placeholder="Выберите тип горшка"
                      value={field.value}
                      onChange={value => setFieldValue("potType", value)}
                      options={potTypeOptions}
                      disabled={isLoading}
                      style={{ width: "100%" }}
                    />
                  )}
                </Field>
              </AntdForm.Item>
            </div>

            <div className={styles.formFieldWrapper}>
              <AntdForm.Item label="Размер горшка (л): " layout="vertical">
                <Field name="potSize">
                  {({ field }: FieldProps) => (
                    <InputNumber
                      placeholder="Размер горшка"
                      value={field.value}
                      onChange={value => setFieldValue("potSize", value ?? undefined)}
                      min={0}
                      disabled={isLoading}
                      style={{ width: "100%" }}
                    />
                  )}
                </Field>
              </AntdForm.Item>
            </div>

            <div className={styles.formFieldWrapper}>
              <AntdForm.Item label="Период: " layout="vertical">
                <Field name="period">
                  {({ field }: FieldProps) => (
                    <Select
                      placeholder="Выберите период"
                      value={field.value}
                      onChange={value => setFieldValue("period", value)}
                      options={periodOptions}
                      disabled={isLoading}
                      style={{ width: "100%" }}
                    />
                  )}
                </Field>
              </AntdForm.Item>
            </div>

            <div className={styles.formFieldWrapper}>
              <AntdForm.Item label="Дней по паспорту: " layout="vertical">
                <Field name="periodDays">
                  {({ field }: FieldProps) => (
                    <InputNumber
                      placeholder="Количество дней"
                      value={field.value}
                      onChange={value => setFieldValue("periodDays", value ?? undefined)}
                      min={0}
                      disabled={isLoading}
                      style={{ width: "100%" }}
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
              <Button disabled={isLoading} size="middle" type="primary" htmlType="submit">
                Сохранить
              </Button>
              {onCancel && (
                <Button
                  disabled={isLoading}
                  size="middle"
                  onClick={onCancel}
                  style={{
                    marginLeft: "8px",
                  }}
                >
                  Отменить
                </Button>
              )}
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
