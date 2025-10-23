import React from "react";

import { EllipsisOutlined } from "@ant-design/icons";
import { Button, Flex, Typography, Image } from "antd";

import { PeriodTag, Tag } from "@/atoms";
import { BrandAvatarAsync } from "@/molecules";

import { Separator } from "../../../atoms/Separator";
import { Height } from "../Height";
import { Humidity } from "../Humidity";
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
  const statisticsShown = activeNote.height || activeNote.humidity || activeNote.temp;

  return (
    <Flex vertical>
      <Flex
        justify="space-between"
        align="start"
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
                fontSize: 12,
              }}
            >
              <Flex gap={6}>
                <span>{activeNote.dayOrder} День.</span>
                <span>{activeNote.weekOrder} Неделя.</span>
              </Flex>
            </Typography.Title>
            {/* {activeNote.status.period.toUpperCase()} */}
            <PeriodTag color={activeNote.period as EPeriod}>{activeNote.period}</PeriodTag>
            {/* Добавить отображение даты? (Дополнительный checkbox при создании) */}
            {/* {dayjs(activeNote.created).format("DD MMMM YYYY")} */}
          </Flex>
        </Flex>
        <Button
          icon={<EllipsisOutlined />}
          type="text"
          onClick={e => {
            e.stopPropagation();
          }}
        />
      </Flex>

      <Flex justify="center">
        {activeNote.poster && (
          <>
            <Separator className={styles.separator} />
            <Image
              width={180}
              src={activeNote.poster.url}
              onClick={e => {
                e.stopPropagation();
              }}
            />
          </>
        )}
      </Flex>
      {activeNote.description && (
        <>
          <Separator className={styles.separator} />
          <Typography.Paragraph>{activeNote.description}</Typography.Paragraph>
        </>
      )}
      {/* <Separator className={styles.separator} />
       */}

      {statisticsShown && (
        <>
          <Separator className={styles.separator}>Статистика</Separator>
          <Flex wrap className={styles.root}>
            {activeNote.height && <Height height={activeNote.height} />}
            {activeNote.humidity && <Humidity humidity={activeNote.humidity} />}

            {/* {extended && (
         <> */}
            {/* {activeNote.co2 && <Co2 co2={activeNote.co2} />} */}

            {/* {activeNote.nightAirTemp && (
             <NightAirTemp temp={activeNote.nightAirTemp.value} />
           )}
           {activeNote.smell && (
             <SmellLvl smell={activeNote.smell} />
           )}
           {activeNote.solutionTemp && (
             <SolutionTemp solutionTemp={activeNote.solutionTemp} />
           )}
           {activeNote.substrateTemp && (
             <SubstrateTemp substrateTemp={activeNote.substrateTemp} />
           )} */}
            {/* </>
       )} */}
            {/* {activeNote.lampDistance && (
         <LampDistance distance={activeNote.lampDistance} />
       )} */}
            {activeNote.temp && <Temp temp={activeNote.temp} />}
          </Flex>
        </>
      )}

      {activeNote.tags && (
        <div className={styles.techniques}>
          <Separator className={styles.separator}>Теги</Separator>
          <Flex wrap gap={12}>
            {activeNote.tags.map(tag => (
              <Tag checked key={tag.id} icon={tag.icon} name={tag.name} />
            ))}
          </Flex>
        </div>
      )}

      {!!activeNote?.watering?.length && (
        <div>
          <Separator className={styles.separator}>Полив</Separator>
          <Flex vertical gap={28}>
            {activeNote.watering.map(watering => {
              const nutrients = watering.nutrients;

              return (
                <Flex key={watering.id} gap={4} vertical>
                  <Typography.Text
                    style={{
                      fontSize: 14,
                    }}
                  >
                    {watering.createdAt}
                  </Typography.Text>

                  {nutrients.map(nutrient => (
                    <Flex gap={12} key={nutrient.id}>
                      <BrandAvatarAsync brandId={nutrient.brand?.id || ""} />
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
                          {/* <ChartLine percents={(nutrient / totalAmount) * 100} /> */}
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
