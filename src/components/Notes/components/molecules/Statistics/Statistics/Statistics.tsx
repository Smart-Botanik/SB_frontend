import React from "react";

import { EllipsisOutlined } from "@ant-design/icons";
import { Button, Flex, Typography, Image } from "antd";
import dayjs from "dayjs";


import { PeriodTag, Tag } from "@/atoms";
import { BrandAvatarAsync } from "@/molecules";



import { Separator } from "../../../atoms/Separator";
import { ChartLine } from "../../../organisms/WeekView/ChartLine";
import { Height } from "../Height";
import { Humidity } from "../Humidity";
import { LampDistance } from "../LampDistance";
import { Temp } from "../Temp";

import styles from "./Statistics.module.scss";

import type { INote } from "@/interfaces";

import CalendarIcon from "@/assets/calendar.svg?react";
import { EPeriod } from "@/enums";

// @todo

interface IStatisticsProps {
  activeNote: INote;
}

export const Statistics: React.FC<IStatisticsProps> = ({ activeNote }) => {
  // const extended = useFeatureFlag("extendedNoteFields");

  return (
    <Flex vertical>
      <Flex
        justify="space-between"
        align="center"
        vertical={false}
        style={{
          paddingTop: "0.35rem",
        }}
      >
        <Flex align="center" gap={16}>
          <div
            style={{
              width: "35px",
              height: "35px",
            }}
          >
            <CalendarIcon />
          </div>
          <Flex vertical align="start" gap={2}>
            <Typography.Title
              level={5}
              style={{
                margin: 0,
              }}
            >
              {activeNote.status.dayOrder} День. {activeNote.status.weekOrder}
              Неделя.
            </Typography.Title>
            <Flex vertical>
              {/* {activeNote.status.period.toUpperCase()} */}
              <PeriodTag color={activeNote.status.period as EPeriod}>
                {activeNote.status.period}
              </PeriodTag>
              {/* Добавить отображение даты? (Дополнительный checkbox при создании) */}
              {/* {dayjs(activeNote.created).format("DD MMMM YYYY")} */}
            </Flex>
          </Flex>
        </Flex>
        <Button
          icon={<EllipsisOutlined />}
          type="text"
          onClick={(e) => {
            e.stopPropagation();
          }}
        />
      </Flex>

      <Separator className={styles.separator} />
      <Flex justify="center">
        {activeNote.poster && (
          <Image
            width={180}
            src={activeNote.poster}
            onClick={(e) => {
              e.stopPropagation();
            }}
          />
        )}
      </Flex>
      <Separator className={styles.separator} />
      <Typography.Paragraph>{activeNote.description}</Typography.Paragraph>
      {/* <Separator className={styles.separator} />
       */}
      <Separator className={styles.separator}>Статистика</Separator>

      <Flex wrap className={styles.root}>
        {activeNote.status.height && (
          <Height height={activeNote.status.height} />
        )}
        {activeNote.status.humidity && (
          <Humidity humidity={activeNote.status.humidity} />
        )}

        {/* {extended && (
          <> */}
        {/* {activeNote.status.co2 && <Co2 co2={activeNote.status.co2} />} */}

        {/* {activeNote.status.nightAirTemp && (
              <NightAirTemp temp={activeNote.status.nightAirTemp.value} />
            )}
            {activeNote.status.smell && (
              <SmellLvl smell={activeNote.status.smell} />
            )}
            {activeNote.status.solutionTemp && (
              <SolutionTemp solutionTemp={activeNote.status.solutionTemp} />
            )}
            {activeNote.status.substrateTemp && (
              <SubstrateTemp substrateTemp={activeNote.status.substrateTemp} />
            )} */}
        {/* </>
        )} */}
        {activeNote.status.lampDistance && (
          <LampDistance distance={activeNote.status.lampDistance} />
        )}
        {activeNote.status.temp && <Temp temp={activeNote.status.temp} />}
      </Flex>

      {activeNote.status.tags && (
        <div className={styles.techniques}>
          <Separator className={styles.separator}>Теги</Separator>
          <Flex wrap gap={12}>
            {activeNote.status.tags.map((tag) => (
              <Tag checked key={tag.id} icon={tag.icon} name={tag.name} />
            ))}
          </Flex>
        </div>
      )}

      {!!activeNote.status.watering.length && (
        <div>
          <Separator className={styles.separator}>Полив</Separator>
          <Flex vertical gap={28}>
            {activeNote.status.watering.map((watering) => {
              console.log("watering", watering);
              const nutrients = watering.nutrients;
              const totalAmount = nutrients.reduce(
                (acc, cur) => acc + (cur.value || 0),
                0
              );

              return (
                <Flex key={watering.id} gap={4} vertical>
                  <Typography.Text
                    style={{
                      fontSize: 14,
                    }}
                  >
                    {watering.createdAt}
                  </Typography.Text>

                  {nutrients.map((nutrient) => (
                    <Flex gap={12} key={nutrient.id}>
                      <BrandAvatarAsync brandId={nutrient.brand_id} />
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
                          {nutrient.name}
                        </Typography.Text>
                        <Flex gap={6} align="center" style={{ width: "90%" }}>
                          <ChartLine
                            percents={(nutrient.value / totalAmount) * 100}
                          />
                          <Typography.Text
                            style={{
                              textWrap: "nowrap",
                              fontSize: 12,
                            }}
                          >
                            {nutrient.value + "мл/л"}
                          </Typography.Text>
                        </Flex>
                      </Flex>
                    </Flex>
                  ))}
                </Flex>
              );
            })}
          </Flex>
        </div>
      )}
    </Flex>
  );
};
