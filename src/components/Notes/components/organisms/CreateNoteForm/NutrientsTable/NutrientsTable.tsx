import React, { useState } from "react";
import {
  Button,
  Card,
  Table,
  Image,
  Flex,
  Typography,
  Input,
  Divider,
} from "antd";
import { DeleteOutlined, PlusCircleFilled } from "@ant-design/icons";

import { ProductsModal } from "@/Modals";
import { Ph, Tds, Volume } from "../Fields";

import nutrientSvgMock from "@/assets/nutrientAvatars/Simplex.png";

import { ENutrientUnit, EProductCategory, EVolumeUnit } from "@/enums";

import styles from "./NutrientsTable.module.scss";
import { Separator } from "../../../atoms";

interface INutrientsTableProps {}

interface INutrientTableItem {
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

export const NutrientsTable: React.FC = () => {
  const [addNutrient, setAddNutrient] = useState(false);
  const [dataSource, updateDataSource] = useState<INutrientTableItem[]>([
    {
      key: "0",
      icon: nutrientSvgMock,
      subTitle: "Big Bud Nutrients",
      title: "Advanced Nutrients",
      addButton: false,
      value: 2,
      nutrientUnit: ENutrientUnit.ML,
      volumeUnit: EVolumeUnit.L,
    },
    {
      key: "1",
      icon: nutrientSvgMock,
      addButton: false,
      subTitle: "Big Bud Nutrients",
      title: "Advanced Nutrients",
      value: 4,
      nutrientUnit: ENutrientUnit.ML,
      volumeUnit: EVolumeUnit.L,
    },
    {
      key: "2",
      addButton: true,
      subTitle: "Click to add row",
      title: "Select nutrient",
    },
  ]);

  const columns = [
    {
      key: "head",
      dataIndex: "head",
      width: "50px",
      render: (_: undefined, { addButton, icon }: INutrientTableItem) => (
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
      render: (_: undefined, { subTitle, title }: INutrientTableItem) => {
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
      render: (value: string, props: INutrientTableItem) => {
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
      render: (_, { nutrientUnit, volumeUnit }: INutrientTableItem) => {
        return nutrientUnit && volumeUnit ? (
          <div>{`${nutrientUnit}/${volumeUnit}`}</div>
        ) : null;
      },
    },
    {
      dataIndex: "delete",
      key: "delete",
      render: (_, { addButton }: INutrientTableItem) => {
        return !addButton ? (
          <Button icon={<DeleteOutlined />} color="danger" variant="outlined" />
        ) : null;
      },
    },
  ];

  return (
    <>
      <Card
        variant="outlined"
        title={
          <Separator
            style={{
              margin: 0,
              padding: 0,
            }}
          >
            Удобрения
          </Separator>
        }
        size="default"
        styles={{
          header: {
            border: 0,
          },
          body: {
            padding: 12,
          },
        }}
      >
        <Flex vertical gap={24}>
          <div className={styles.nutrientsWrapper}>
            <Divider
              style={{
                margin: 0,
                padding: 0,
              }}
            />
            <Table
              showHeader={false}
              columns={columns as any}
              dataSource={dataSource as any}
              pagination={false}
            />
          </div>
          <Flex gap={18} vertical>
            <Flex gap={12}>
              <Ph />
              <Tds />
              <Volume />
            </Flex>
            <Divider
              style={{
                margin: 0,
                padding: 0,
              }}
            />
            <Button block>Добавить полив</Button>
          </Flex>
        </Flex>
      </Card>
      {addNutrient && (
        <ProductsModal
          title="Добавить удобрения"
          category={EProductCategory.NUTRIENT}
          open={addNutrient}
          onCancel={() => setAddNutrient(false)}
          onSelect={(product) =>
            updateDataSource([
              ...dataSource,
              {
                key: "1",
                icon: nutrientSvgMock,
                addButton: false,
                subTitle: "Big Bud Nutrients",
                title: "Advanced Nutrients",
                value: 4,
                nutrientUnit: ENutrientUnit.ML,
                volumeUnit: EVolumeUnit.L,
              },
            ])
          }
        />
      )}
    </>
  );
};
