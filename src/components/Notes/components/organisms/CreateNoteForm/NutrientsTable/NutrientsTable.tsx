import React, { useState } from "react";
import { PlusCircleFilled, DeleteOutlined } from "@ant-design/icons";
import {
  Button,
  Card,
  Divider,
  Flex,
  Form,
  Image,
  Input,
  Table,
  TimePicker,
  Typography,
} from "antd";

import dayjs from "dayjs";
// import customParseFormat from "dayjs/plugin/customParseFormat";

import nutrientSvgMock from "@/assets/nutrientAvatars/Simplex.png";

import { ProductsModal } from "@/Modals";
import { Ph, Tds, Volume } from "../Fields";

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

export const NutrientsTable: React.FC = () => {
  const [addNutrient, setAddNutrient] = useState(false);
  const [dataSource, updateDataSource] = useState<INutrientsFieldItem[]>([
    {
      key: "0",
      icon: "nutrientSvgMock",
      subTitle: "Big Bud Nutrients",
      title: "Advanced Nutrients",
      addButton: false,
      value: 2,
      nutrientUnit: ENutrientUnit.ML,
      volumeUnit: EVolumeUnit.L,
    },
    {
      key: "1",
      icon: "nutrientSvgMock",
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
      hoverable
      style={{
        width: "100%",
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
            dataSource={dataSource as any}
            pagination={false}
          />
          <Flex gap={12} vertical>
            <Card
              variant="borderless"
              styles={{
                header: {
                  minHeight: "36px",
                },
              }}
              title={
                <Typography.Title
                  level={5}
                  style={{
                    // margin: "18px 0 18px 0",
                    margin: "0",
                    padding: 0,
                  }}
                >
                  Компот
                </Typography.Title>
              }
            >
              <Flex gap={4} vertical>
                <Ph />
                <Tds />
                <Volume />
              </Flex>
            </Card>
            <Card
              variant="borderless"
              styles={{
                header: {
                  minHeight: "36px",
                },
              }}
              title={
                <Typography.Title
                  level={5}
                  style={{
                    margin: "0px 0 0px 0",
                    padding: 0,
                  }}
                >
                  Дренаж
                </Typography.Title>
              }
            >
              <Flex gap={4} vertical>
                <Ph />
                <Tds />
                <Volume />
              </Flex>
            </Card>
            <Form.Item
              style={{
                margin: 0,
                marginLeft: "28px",
                padding: "4px 0 4px 0",
              }}
              label={<Typography.Text strong>Время внесения:</Typography.Text>}
              layout="vertical"
            >
              <Flex vertical>
                <TimePicker
                  size="small"
                  placeholder="Выберите время"
                  style={{
                    width: "200px",
                  }}
                  defaultOpenValue={dayjs("00:00:00", "HH:mm:ss")}
                />
              </Flex>
            </Form.Item>
          </Flex>
          {/* <Divider
            style={{
              margin: "8px 0",
            }}
          /> */}
        </Flex>
      </Flex>

      {/* {addNutrient && (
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
                icon: "nutrientSvgMock",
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
      )} */}
    </Card>
  );
};
