import React, { useState } from "react";

import {
  Button,
  Divider,
  Alert,
  Form as AntdForm,
  DatePicker,
  Input as AntdInput,
  Select,
  Modal,
} from "antd";
import classNames from "classnames";
import dayjs from "dayjs";
import { Form, Formik, Field, type FieldProps } from "formik";

import styles from "./PlantForm.module.scss";

import type { ICreatePlantForm, IPlant } from "@/interfaces";

import PlantIcon from "@/assets/plant_icon.svg?react";
import { Input, PeriodField } from "@/core/components";
import { DATE_FORMAT, ISO_DATE_FORMAT } from "@/core/constants";
import { EBrandCategory, EProductCategory, EPotType } from "@/core/enums";
import { ProductsBar } from "@/modules/Diary/components/organisms/ProductsBar";

interface PlantFormProps {
  plant?: IPlant;
  isFailed?: boolean;
  isLoading?: boolean;
  onSubmit: (values: ICreatePlantForm) => void;
  onCancel?: () => void;
}

const getDefaultValues = (): ICreatePlantForm => ({
  name: "",
  description: "",
  product: undefined,
  startedAt: undefined,
  potType: undefined,
  potSize: undefined,
  period: undefined,
  periodDays: undefined,
});

const mapPlantToFormValues = ({
  title,
  description,
  product,
  startedAt,
  potType,
  potSize,
  period,
  periodDays,
}: Partial<IPlant>): ICreatePlantForm => ({
  name: title,
  description,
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

export const PlantForm: React.FC<PlantFormProps> = ({
  plant,
  isFailed,
  isLoading,
  onSubmit,
  onCancel,
}) => {
  const initialValues = plant ? mapPlantToFormValues(plant) : getDefaultValues();
  const [removeProductModalOpen, setRemoveProductModalOpen] = useState(false);

  return (
    <Formik<ICreatePlantForm> onSubmit={onSubmit} enableReinitialize initialValues={initialValues}>
      {({ setFieldValue, handleSubmit, values }) => (
        <Form onSubmit={handleSubmit}>
          <div className={styles.form}>
            <div className={styles.formFieldWrapper}>
              <AntdForm.Item label="Название: " layout="vertical" required>
                <Field name="name">
                  {({ field }: FieldProps) => (
                    <Input
                      id="plant-name-input"
                      name="name"
                      color="green"
                      placeholder="Название растения"
                      size="small"
                      disabled={isLoading}
                      error={isFailed}
                      value={field.value}
                      onChange={({ target: { value } }) => setFieldValue("name", value)}
                    />
                  )}
                </Field>
              </AntdForm.Item>
            </div>

            <div className={styles.formFieldWrapper}>
              <AntdForm.Item label="Продукт: " layout="vertical" rules={[{ required: true }]}>
                <ProductsBar
                  limit={1}
                  onSelect={value => setFieldValue("product", value)}
                  addText="Добавить растение"
                  addButtonId="plant-product-add-btn"
                  icon={<PlantIcon />}
                  productCategory={EProductCategory.SEED}
                  brandCategory={EBrandCategory.BREADER}
                  disabled={isLoading}
                  items={
                    values.product
                      ? [
                          <ProductsBar.Item
                            key={values.product.id}
                            item={values.product}
                            onRemove={() => setRemoveProductModalOpen(true)}
                          />,
                        ]
                      : []
                  }
                />
              </AntdForm.Item>
            </div>

            <Modal
              title="Подтвердите удаление"
              open={removeProductModalOpen}
              onOk={() => {
                setFieldValue("product", undefined);
                setRemoveProductModalOpen(false);
              }}
              onCancel={() => setRemoveProductModalOpen(false)}
              okText="Удалить"
              cancelText="Отмена"
              okButtonProps={{ danger: true, id: "confirm-remove-product-btn" }}
            >
              <p>Удалить продукт из формы?</p>
            </Modal>

            <div className={styles.formFieldWrapper}>
              <AntdForm.Item label="Дата начала: " layout="vertical">
                <Field name="startedAt">
                  {({ field }: FieldProps) => (
                    <DatePicker
                      id="plant-started-at-picker"
                      placeholder="Дата начала"
                      value={field.value ? dayjs(field.value) : null}
                      onChange={date => {
                        if (date) {
                          setFieldValue("startedAt", date.format(ISO_DATE_FORMAT));
                        } else {
                          setFieldValue("startedAt", undefined);
                        }
                      }}
                      size="small"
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
                      id="plant-pot-type-select"
                      placeholder="Выберите тип горшка"
                      value={field.value}
                      onChange={value => setFieldValue("potType", value)}
                      options={potTypeOptions}
                      disabled={isLoading}
                      size="small"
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
                    <AntdInput
                      id="plant-pot-size-input"
                      placeholder="Размер горшка"
                      type="number"
                      min={0}
                      step={1}
                      value={field.value ?? ""}
                      onChange={({ target: { value } }) => {
                        if (value === "") {
                          setFieldValue("potSize", undefined);
                        } else {
                          const num = Number(value);
                          if (!Number.isNaN(num)) setFieldValue("potSize", num);
                        }
                      }}
                      disabled={isLoading}
                      size="small"
                      style={{ width: "100%" }}
                    />
                  )}
                </Field>
              </AntdForm.Item>
            </div>

            <div className={styles.formFieldWrapper}>
              <AntdForm.Item label="Период: " layout="vertical">
                <PeriodField
                  name="period"
                  id="plant-period-select"
                  disabled={isLoading}
                  size="small"
                  style={{ width: "100%" }}
                />
              </AntdForm.Item>
            </div>

            <div className={styles.formFieldWrapper}>
              <AntdForm.Item label="Дней по паспорту: " layout="vertical">
                <Field name="periodDays">
                  {({ field }: FieldProps) => (
                    <AntdInput
                      id="plant-period-days-input"
                      placeholder="Количество дней"
                      type="number"
                      min={0}
                      step={1}
                      value={field.value ?? ""}
                      onChange={({ target: { value } }) => {
                        if (value === "") {
                          setFieldValue("periodDays", undefined);
                        } else {
                          const num = Number(value);
                          if (!Number.isNaN(num)) setFieldValue("periodDays", num);
                        }
                      }}
                      disabled={isLoading}
                      size="small"
                      style={{ width: "100%" }}
                    />
                  )}
                </Field>
              </AntdForm.Item>
            </div>

            <div className={styles.formFieldWrapper}>
              <AntdForm.Item label="Описание: " layout="vertical">
                <Field name="description">
                  {({ field }: FieldProps) => (
                    <AntdInput.TextArea
                      id="plant-description-input"
                      placeholder="Добавьте описание"
                      disabled={isLoading}
                      size="small"
                      value={field.value ?? ""}
                      onChange={({ target: { value } }) => setFieldValue("description", value)}
                      autoSize={{ minRows: 3, maxRows: 6 }}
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
                id="plant-submit-btn"
                disabled={isLoading}
                size="small"
                type="primary"
                htmlType="submit"
                className={styles.actionButton}
              >
                Сохранить
              </Button>
              {onCancel && (
                <Button
                  disabled={isLoading}
                  size="small"
                  onClick={onCancel}
                  className={classNames(styles.actionButton, styles.cancelButton)}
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
