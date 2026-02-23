import React from "react";

// import { DeleteOutlined } from "@ant-design/icons";
import { DeleteOutlined } from "@ant-design/icons";
import { Button, Flex, Typography } from "antd";
// import { Button } from "antd";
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
    <div>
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
              <div>
                <Flex align="center" gap={12} style={{ marginBottom: 8 }}>
                  <Typography.Title
                    level={5}
                    style={{
                      margin: 0,
                      padding: 0,
                    }}
                  >
                    Раствор
                  </Typography.Title>
                </Flex>
                <Flex gap={4} vertical>
                  <Ph fieldName={`${name}[${i}].solution.ph.value`} />
                  <Tds fieldName={`${name}[${i}].solution.tds.value`} />
                  <Volume fieldName={`${name}[${i}].solution.volume.value`} />
                </Flex>
              </div>
              <div>
                <Flex align="center" gap={12} style={{ marginBottom: 8 }}>
                  <Typography.Title
                    level={5}
                    style={{
                      margin: 0,
                      padding: 0,
                    }}
                  >
                    Дренаж
                  </Typography.Title>
                </Flex>
                <Flex gap={4} vertical>
                  <Ph fieldName={`${name}[${i}].drainage.ph.value`} />
                  <Tds fieldName={`${name}[${i}].drainage.tds.value`} />
                  <Volume fieldName={`${name}[${i}].drainage.volume.value`} />
                </Flex>
              </div>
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
    </div>
  );
};
