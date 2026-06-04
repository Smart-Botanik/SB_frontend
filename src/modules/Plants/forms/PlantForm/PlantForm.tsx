import { observer } from "mobx-react-lite";
import React, { useState } from "react";

import { Button, Form as AntdForm, Input, InputNumber, Modal, Select } from "antd";
import { Field, Form, Formik } from "formik";

import type { ICreatePlantForm, IProduct } from "@/interfaces";
import type { ILocation } from "@/interfaces";

import PlantIcon from "@/assets/plant_icon.svg?react";
import { useActiveLocations } from "@/core/hooks";
import { EPlantPeriod, EPotType } from "@/core/enums";
import { EBrandCategory, EProductCategory } from "@/core/enums";
import { ProductsBar } from "@/modules/Diary/components/organisms/ProductsBar";

const POT_TYPE_OPTIONS: { value: EPotType; label: string }[] = [
  { value: EPotType.GROW_BAG, label: "Гроу-мешок" },
  { value: EPotType.AIR_POT, label: "Air Pot" },
  { value: EPotType.STANDART, label: "Стандарт" },
  { value: EPotType.PLASTIC, label: "Пластик" },
];

const PERIOD_OPTIONS: { value: EPlantPeriod; label: string }[] = [
  { value: EPlantPeriod.GERM, label: "Проращивание" },
  { value: EPlantPeriod.VEGA, label: "Вегетация" },
  { value: EPlantPeriod.BLOOM, label: "Цветение" },
  { value: EPlantPeriod.HARVEST, label: "Урожай" },
];

interface PlantFormProps {
  initialValues: ICreatePlantForm;
  onSubmit: (values: ICreatePlantForm) => void | Promise<void>;
  isLoading?: boolean;
}

export const PlantForm = observer(({ initialValues, onSubmit, isLoading }: PlantFormProps) => {
  const [removeProductModalOpen, setRemoveProductModalOpen] = useState(false);
  const { locations: activeLocations } = useActiveLocations();
  const locationOptions = activeLocations.map((loc: ILocation) => ({
    value: loc.id,
    label: loc.name,
  }));

  return (
    <Formik<ICreatePlantForm> initialValues={initialValues} onSubmit={onSubmit} enableReinitialize>
      {({ values, handleSubmit, setFieldValue }) => (
        <Form
          onSubmit={e => {
            e.preventDefault();
            handleSubmit();
          }}
        >
          <AntdForm layout="vertical" style={{ maxWidth: 500 }}>
            <AntdForm.Item label="Название" required>
              <Field name="name">
                {({ field }: { field: { value: string } }) => (
                  <Input
                    id="plant-name-input"
                    name="name"
                    value={field.value}
                    onChange={e => setFieldValue("name", e.target.value)}
                    placeholder="Название растения"
                    disabled={isLoading}
                  />
                )}
              </Field>
            </AntdForm.Item>

            <AntdForm.Item label="Сорт / продукт">
              <ProductsBar
                limit={1}
                onSelect={(value: IProduct) => setFieldValue("product", value)}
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

            <AntdForm.Item label="Место (локация)">
              <Select
                value={values.current_location?.id}
                onChange={id => {
                  const loc = activeLocations.find(l => l.id === id);
                  setFieldValue("current_location", loc);
                }}
                placeholder="Выберите локацию"
                allowClear
                style={{ width: "100%" }}
                disabled={isLoading}
                options={locationOptions}
              />
            </AntdForm.Item>

            <AntdForm.Item label="Световой день (часов)">
              <InputNumber
                value={values.light_cycle}
                onChange={v => setFieldValue("light_cycle", v ?? undefined)}
                min={0}
                max={24}
                placeholder="0–24"
                style={{ width: "100%" }}
                disabled={isLoading}
              />
            </AntdForm.Item>

            <AntdForm.Item label="Дата начала">
              <Input
                type="date"
                value={values.startedAt ?? ""}
                onChange={e => setFieldValue("startedAt", e.target.value || undefined)}
                disabled={isLoading}
              />
            </AntdForm.Item>

            <AntdForm.Item label="Тип горшка">
              <Select
                value={values.potType}
                onChange={v => setFieldValue("potType", v)}
                placeholder="Выберите тип"
                allowClear
                style={{ width: "100%" }}
                disabled={isLoading}
                options={POT_TYPE_OPTIONS}
              />
            </AntdForm.Item>

            <AntdForm.Item label="Размер горшка (л)">
              <InputNumber
                value={values.potSize}
                onChange={v => setFieldValue("potSize", v ?? undefined)}
                min={0}
                placeholder="Объём в литрах"
                style={{ width: "100%" }}
                disabled={isLoading}
              />
            </AntdForm.Item>

            <AntdForm.Item label="Период">
              <Select
                value={values.period}
                onChange={v => setFieldValue("period", v)}
                placeholder="Выберите период"
                allowClear
                style={{ width: "100%" }}
                disabled={isLoading}
                options={PERIOD_OPTIONS}
              />
            </AntdForm.Item>

            <AntdForm.Item label="Дней по паспорту">
              <InputNumber
                value={values.periodDays}
                onChange={v => setFieldValue("periodDays", v ?? undefined)}
                min={0}
                placeholder="Дней"
                style={{ width: "100%" }}
                disabled={isLoading}
              />
            </AntdForm.Item>

            <AntdForm.Item label="Описание">
              <Input.TextArea
                value={values.description ?? ""}
                onChange={e => setFieldValue("description", e.target.value || undefined)}
                placeholder="Описание"
                rows={3}
                disabled={isLoading}
              />
            </AntdForm.Item>

            <AntdForm.Item>
              <Button type="primary" htmlType="submit" loading={isLoading}>
                Сохранить
              </Button>
            </AntdForm.Item>
          </AntdForm>
        </Form>
      )}
    </Formik>
  );
});
