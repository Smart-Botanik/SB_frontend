import React from "react";

import { Divider, Flex, Typography } from "antd";
import dayjs from "dayjs";

import styles from "./NoteWateringSection.module.scss";

import type { INote } from "@/interfaces";

import { Separator } from "@/modules/Plants/Note/components";

interface INoteWateringSectionProps {
  watering: INote["watering"];
}

export const NoteWateringSection: React.FC<INoteWateringSectionProps> = ({ watering }) => {
  if (!watering?.length) {
    return null;
  }

  // watering[0].

  return (
    <Flex style={{ padding: "0.25rem 0.85rem" }} vertical>
      <Separator className={styles.separator}>Полив</Separator>
      <Flex vertical gap={28}>
        {watering.map(wateringItem => {
          const nutrients = wateringItem.nutrients;

          return (
            <Flex key={wateringItem.id} gap={4} vertical>
              {wateringItem.createdTime && (
                <Typography.Text
                  style={{
                    fontSize: 14,
                    marginBottom: 12,
                  }}
                >
                  Время полива{" "}
                  <strong>{dayjs(wateringItem.createdTime, "HH:mm:ss.SSS").format("HH:mm")}</strong>
                </Typography.Text>
              )}

              {nutrients.map(nutrient => {
                return (
                  <Flex gap={12} key={nutrient.id}>
                    {nutrient?.product?.avatar?.url && (
                      <img
                        alt={`nutrient name` + nutrient.product.name}
                        className={styles.nutrientBrandImg}
                        src={nutrient.product.avatar.url}
                      />
                    )}
                    <Flex
                      style={{
                        width: "100%",
                      }}
                      align="left"
                      vertical
                    >
                      <Typography.Text
                        strong
                        style={{
                          fontSize: 12,
                        }}
                      >
                        {nutrient.product?.name}
                      </Typography.Text>
                      {!!nutrient.amount?.value && (
                        <Flex gap={6} align="center" style={{ width: "90%" }}>
                          <Typography.Text
                            style={{
                              textWrap: "nowrap",
                              fontSize: 12,
                            }}
                          >
                            {nutrient.amount?.value + "мл/л"}
                          </Typography.Text>
                        </Flex>
                      )}
                    </Flex>
                  </Flex>
                );
              })}

              <Flex vertical>
                <Typography.Text
                  strong
                  style={{
                    fontSize: 12,
                  }}
                >
                  Компот:
                </Typography.Text>
                <Flex gap={12}>
                  {wateringItem.solution?.ph?.value && (
                    <Typography.Text
                      style={{
                        fontSize: 12,
                      }}
                    >
                      PH: {wateringItem.solution?.ph?.value}
                    </Typography.Text>
                  )}
                  {wateringItem.solution?.tds?.value && (
                    <Typography.Text
                      style={{
                        fontSize: 12,
                      }}
                    >
                      PPM: {wateringItem.solution?.tds?.value}
                    </Typography.Text>
                  )}
                  {wateringItem.solution?.volume?.value && (
                    <Typography.Text
                      style={{
                        fontSize: 12,
                      }}
                    >
                      {wateringItem.solution?.volume?.value} {wateringItem.solution?.volume?.unit}
                    </Typography.Text>
                  )}
                </Flex>
              </Flex>

              <Flex vertical>
                <Typography.Text
                  strong
                  style={{
                    fontSize: 12,
                  }}
                >
                  Дренаж:
                </Typography.Text>
                <Flex gap={12}>
                  {wateringItem.drainage?.ph?.value && (
                    <Typography.Text
                      style={{
                        fontSize: 12,
                      }}
                    >
                      PH: {wateringItem.drainage?.ph?.value}
                    </Typography.Text>
                  )}
                  {wateringItem.drainage?.tds?.value && (
                    <Typography.Text
                      style={{
                        fontSize: 12,
                      }}
                    >
                      PPM: {wateringItem.drainage?.tds?.value}
                    </Typography.Text>
                  )}
                  {wateringItem.drainage?.volume?.value && (
                    <Typography.Text
                      style={{
                        fontSize: 12,
                      }}
                    >
                      {wateringItem.drainage?.volume?.value} {wateringItem.drainage?.volume?.unit}
                    </Typography.Text>
                  )}
                </Flex>
              </Flex>

              <Divider
                style={{
                  margin: "12px 0 ",
                }}
              />
            </Flex>
          );
        })}
      </Flex>
    </Flex>
  );
};
