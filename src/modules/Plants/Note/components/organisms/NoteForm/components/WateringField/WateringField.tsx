import React from "react";

// import { DeleteOutlined } from "@ant-design/icons";
import { DeleteOutlined } from "@ant-design/icons";
import { Button, Card, Flex, Form, TimePicker, Typography } from "antd";
// import { Button } from "antd";
import dayjs from "dayjs";
import { useField, useFormikContext } from "formik";

import { AutofillWateringButton } from "../Autofill/AutofillWateringButton";
import { Ph, Tds, Volume } from "../Fields";
import { NutrientsTable } from "../NutrientsTable";

import type { IWateringItem } from "@/interfaces";

import { DashedButton } from "@/core/components/molecules";

interface IWateringFieldProps {
  name: string;
  autofillEnabled?: boolean;
  disabled?: boolean;
  /** Режим одного полива (для PlantEvent type=watering). Скрывает кнопки добавления/удаления. */
  singleWatering?: boolean;
}

// @todo Watering[s]Field
export const WateringField: React.FC<IWateringFieldProps> = ({
  autofillEnabled,
  name,
  disabled,
  singleWatering = false,
}) => {
  const { setFieldValue } = useFormikContext();
  const [field] = useField(name);
  const waterings = field.value || [];

  return (
    <Card
      size="small"
      title={
        <Flex
          justify="center"
          gap={8}
          style={{
            padding: "14px 0",
          }}
        >
          <Typography.Title
            level={5}
            style={{
              margin: "0",
            }}
          >
            Полив
          </Typography.Title>
          {autofillEnabled && <AutofillWateringButton disabled={disabled} />}
        </Flex>
      }
    >
      <Flex vertical gap={24}>
        {waterings.map((watering: IWateringItem, i: number) => (
          <div key={i}>
            <NutrientsTable
              key={watering.id}
              fieldName={`${name}[${i}].nutrients`}
              headerExtra={
                !singleWatering ? (
                  <Button
                    id={`delete-watering-button-${i}`}
                    type="text"
                    danger
                    icon={<DeleteOutlined />}
                    disabled={disabled}
                    onClick={() => {
                      const updatedWaterings = waterings.filter(
                        (_: IWateringItem, index: number) => index !== i
                      );
                      setFieldValue(field.name, updatedWaterings);
                    }}
                    style={{ flexShrink: 0 }}
                  />
                ) : undefined
              }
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
                  <Ph fieldName={`${name}[${i}].solution.ph.value`} />
                  <Tds fieldName={`${name}[${i}].solution.tds.value`} />
                  <Volume fieldName={`${name}[${i}].solution.volume.value`} />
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
                  <Ph fieldName={`${name}[${i}].drainage.ph.value`} />
                  <Tds fieldName={`${name}[${i}].drainage.tds.value`} />
                  <Volume fieldName={`${name}[${i}].drainage.volume.value`} />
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
                    id={`watering-time-${i}`}
                    classNames={{
                      popup: `watering-time-popup-${i}`,
                    }}
                    size="small"
                    placeholder="Выберите время"
                    style={{
                      width: "200px",
                    }}
                    value={
                      watering.createdTime
                        ? dayjs.isDayjs(watering.createdTime)
                          ? watering.createdTime
                          : dayjs(watering.createdTime, "HH:mm:ss")
                        : null
                    }
                    onChange={(_, date) => {
                      setFieldValue(`${name}[${i}].createdTime`, date);
                    }}
                    defaultOpenValue={dayjs("00:00:00", "HH:mm:ss")}
                  />
                </Flex>
              </Form.Item>
            </Flex>
          </div>
        ))}

        {!singleWatering && (
          <Flex vertical gap={4}>
            <DashedButton
              id="add-watering-button"
              block
              disabled={disabled}
              size="small"
              onClick={() => setFieldValue(field.name, [...waterings, {}])}
            >
              Добавить полив
            </DashedButton>
          </Flex>
        )}
      </Flex>
    </Card>
  );
};
