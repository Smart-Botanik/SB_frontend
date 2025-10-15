import React, { useState } from "react";

import { PlusCircleFilled, DeleteOutlined } from "@ant-design/icons";
import { Button, Card, Flex, Image, Input, Table, Typography } from "antd";
import { useField } from "formik";

import { ProductsModal } from "@/Modals";

import type { INutrientItem } from "@/interfaces";

import { ENutrientUnit, EProductCategory, EVolumeUnit } from "@/enums";

interface INutrientsFieldItem {
  key: string;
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
}

export const NutrientsTable: React.FC<INutrientsTableProps> = ({
  fieldName,
}) => {
  const [field, _, { setValue }] = useField<INutrientItem[]>(fieldName);
  const nutrients = field.value || [];

  const source: INutrientsFieldItem[] = [
    ...nutrients.map((nutrient, i) => ({
      key: i + "",
      icon: nutrient.brand_id,
      subTitle: nutrient.brand_name,
      title: nutrient.name,
      addButton: false,
      value: nutrient.value,
      nutrientUnit: ENutrientUnit.ML,
      volumeUnit: EVolumeUnit.L,
    })),
    {
      key: "add",
      addButton: true,
      subTitle: "Click to add row",
      title: "Select nutrient",
    },
  ];

  // field
  const [addNutrient, setAddNutrient] = useState(false);
  const columns = [
    {
      key: "head",
      dataIndex: "head",
      width: "50px",
      render: (_: undefined, { addButton, icon }: INutrientsFieldItem) => (
        <div>
          {addButton ? (
            <Button
              icon={<PlusCircleFilled />}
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
      render: (_: undefined, { subTitle, title }: INutrientsFieldItem) => {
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
      render: (value: string, props: INutrientsFieldItem) => {
        return Object.hasOwn(props, "value") ? (
          <Input
            value={value}
            variant="underlined"
            style={{
              width: "60px",
            }}
          />
        ) : null;
      },
    },
    {
      dataIndex: "nutrientUnit",
      key: "nutrientUnit",
      render: (_, { nutrientUnit, volumeUnit }: INutrientsFieldItem) => {
        return nutrientUnit && volumeUnit ? (
          <div>{`${nutrientUnit}/${volumeUnit}`}</div>
        ) : null;
      },
    },
    {
      dataIndex: "delete",
      key: "delete",
      render: (_, { addButton }: INutrientsFieldItem) => {
        return !addButton ? (
          <Button icon={<DeleteOutlined />} color="danger" variant="outlined" />
        ) : null;
      },
    },
  ];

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
              <Typography.Title
                level={5}
                style={{
                  margin: 0,
                  // margin: "0 0 16px 0",
                  padding: 0,
                }}
              >
                Удобрения
              </Typography.Title>
            )}
            showHeader={false}
            columns={columns as any}
            dataSource={source as any}
            pagination={false}
          />
        </Flex>
      </Flex>

      {addNutrient && (
        <ProductsModal
          title="Добавить удобрения"
          category={EProductCategory.NUTRIENT}
          open={addNutrient}
          onCancel={() => setAddNutrient(false)}
          onSelect={(product) => {
            setValue([...field.value, product]);
            // updateDataSource([
            //   ...dataSource,
            //   {
            //     key: "1",
            //     icon: "nutrientSvgMock",
            //     addButton: false,
            //     subTitle: "Big Bud Nutrients",
            //     title: "Advanced Nutrients",
            //     value: 4,
            //     nutrientUnit: ENutrientUnit.ML,
            //     volumeUnit: EVolumeUnit.L,
            //   },
            // ]);
          }}
        />
      )}
    </Card>
  );
};
