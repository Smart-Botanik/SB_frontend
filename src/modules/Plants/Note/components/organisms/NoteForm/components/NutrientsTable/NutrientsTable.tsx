import React, { useMemo, useState } from "react";

import { PlusCircleFilled, DeleteOutlined } from "@ant-design/icons";
import { Button, Card, Flex, Image, Input, Table, Typography } from "antd";
import { Field, useField, type FieldProps } from "formik";

import type { INutrientItem } from "@/interfaces";

import { EBrandCategory, ENutrientUnit, EProductCategory, EVolumeUnit } from "@/core/enums";
import { ProductsModal } from "@/modules/Modals";

interface INutrientsFieldItem {
  key: number | string;
  // svg
  icon?: string;
  subTitle?: string;
  title?: string;
  value?: number;

  nutrientUnit?: ENutrientUnit;
  volumeUnit?: EVolumeUnit;

  addButton?: boolean;
}

interface INutrientsTableProps {
  fieldName: string;
  headerExtra?: React.ReactNode;
}

export const NutrientsTable: React.FC<INutrientsTableProps> = ({ fieldName, headerExtra }) => {
  const [field, _, { setValue }] = useField<INutrientItem[]>(fieldName);
  const nutrients = useMemo(() => field.value || [], [field.value]);
  const [addNutrient, setAddNutrient] = useState(false);

  const handleCancelModal = () => {
    setAddNutrient(false);
  };

  const source: INutrientsFieldItem[] = useMemo(
    () => [
      ...nutrients.map((nutrient, i) => ({
        key: i,
        icon: nutrient.product?.avatar.url,
        subTitle: nutrient.product?.brand?.name || "",
        title: nutrient.product?.name,
        addButton: false,
        value: nutrient.amount?.value,
        nutrientUnit: ENutrientUnit.MLL,
      })),
      {
        key: "add",
        addButton: true,
        subTitle: "Click to add row",
        title: "Select nutrient",
      },
    ],
    [nutrients]
  );

  const columns = useMemo(
    () => [
      {
        key: "head",
        dataIndex: "head",
        width: "50px",
        render: (_: unknown, { addButton, icon }: INutrientsFieldItem) => (
          <div>
            {addButton ? (
              <Button
                icon={<PlusCircleFilled />}
                id="add-nutrient-button"
                onClick={() => setAddNutrient(true)}
              />
            ) : (
              <Image src={icon} width={25} />
            )}
          </div>
        ),
      },
      {
        dataIndex: "name",
        key: "name",
        render: (_: unknown, { subTitle, title }: INutrientsFieldItem) => {
          return (
            <Flex vertical>
              <Typography.Text strong>{subTitle}</Typography.Text>
              <Typography.Text>{title}</Typography.Text>
            </Flex>
          );
        },
      },
      {
        dataIndex: "value",
        key: "value",
        render: (value: string, { key, ...props }: INutrientsFieldItem) => {
          return Object.hasOwn(props, "value") ? (
            <Field
              name={`${fieldName}[${key}].amount.value`}
              render={({ field, form: { setFieldValue } }: FieldProps) => {
                return (
                  <Input
                    value={field.value}
                    name={`${fieldName}[${key}].amount.value`}
                    onChange={e => setFieldValue(field.name, e.target.value)}
                    variant="underlined"
                    style={{
                      width: "60px",
                    }}
                  />
                );
              }}
            />
          ) : null;
        },
      },
      {
        dataIndex: "nutrientUnit",
        key: "nutrientUnit",
        render: (_: unknown, { nutrientUnit }: INutrientsFieldItem) => {
          return nutrientUnit ? <div>мл/л</div> : null;
        },
      },
      {
        dataIndex: "delete",
        key: "delete",
        render: (_: unknown, { addButton, key }: INutrientsFieldItem) => {
          const handleRemove = () => {
            if (typeof key !== "number") return;
            const next = nutrients.filter((_, i) => i !== key);
            setValue(next);
          };
          return !addButton ? (
            <Button
              icon={<DeleteOutlined />}
              color="danger"
              variant="outlined"
              onClick={handleRemove}
            />
          ) : null;
        },
      },
    ],

    [fieldName, nutrients, setValue, setAddNutrient]
  );

  return (
    <Card
      variant="borderless"
      style={{
        width: "100%",
        marginBottom: "28px",
      }}
    >
      <Flex gap={18} vertical>
        <Flex gap={12} vertical>
          <Table
            size="small"
            title={() => (
              <Flex justify="center" align="center" gap={14}>
                <Typography.Title
                  level={5}
                  style={{
                    margin: 0,
                    padding: 0,
                  }}
                >
                  Удобрения
                </Typography.Title>
                {headerExtra}
              </Flex>
            )}
            showHeader={false}
            columns={columns}
            dataSource={source}
            pagination={false}
          />
        </Flex>
      </Flex>

      {addNutrient && (
        <ProductsModal
          title="Добавить удобрения"
          brandCategory={EBrandCategory.NUTRIENT}
          productCategory={EProductCategory.NUTRIENT}
          open={addNutrient}
          onCancel={handleCancelModal}
          onSelect={product => {
            setValue([
              ...nutrients,
              {
                product,
              },
            ]);
            handleCancelModal();
          }}
        />
      )}
    </Card>
  );
};
