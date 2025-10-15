import React from "react";

import { Button, Card, Flex, Form, TimePicker, Typography } from "antd";
import dayjs from "dayjs";
import { Field, type FieldProps } from "formik";

import { Ph, Tds, Volume } from "../Fields";
import { NutrientsTable } from "../NutrientsTable";

import type { INote } from "@/interfaces";

interface IWateringFieldProps {
  name: string;
}

// @todo Watering[s]Field
export const WateringField: React.FC<IWateringFieldProps> = ({ name }) => {
  return (
    <Card
      size="small"
      title={<Typography.Title level={5}>Полив</Typography.Title>}
    >
      <Field name={name}>
        {({ field, form }: FieldProps<INote["status"]["watering"]>) => {
          return (
            <Flex vertical gap={24}>
              {field.value?.map((watering, i) => (
                <div key={i}>
                  <NutrientsTable
                    key={watering.id}
                    fieldName={`${name}[${i}].nutrients`}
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
                        <Ph fieldName={`${name}[${i}].solution.pH`} />
                        <Tds fieldName={`${name}[${i}].solution.tds.value`} />
                        <Volume
                          fieldName={`${name}[${i}].solution.volume.value`}
                        />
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
                        <Ph fieldName={`${name}[${i}].drainage.pH`} />
                        <Tds fieldName={`${name}[${i}].drainage.tds.value`} />
                        <Volume
                          fieldName={`${name}[${i}].drainage.volume.value`}
                        />
                      </Flex>
                    </Card>
                    <Form.Item
                      style={{
                        margin: 0,
                        marginLeft: "28px",
                        padding: "4px 0 4px 0",
                      }}
                      label={
                        <Typography.Text strong>
                          Время внесения:
                        </Typography.Text>
                      }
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
                </div>
              ))}

              <div>
                <Button
                  block
                  size="small"
                  onClick={() =>
                    form.setFieldValue(field.name, [...field.value, {}])
                  }
                >
                  Добавить полив
                </Button>
              </div>
            </Flex>
          );
        }}
      </Field>
    </Card>
  );
};
