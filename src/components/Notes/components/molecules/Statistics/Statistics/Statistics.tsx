import React from "react";
import { Button, Flex, Typography, Image } from "antd";
import dayjs from "dayjs";
import { EllipsisOutlined } from "@ant-design/icons";

import { Separator } from "../../../atoms/Separator";
import CalendarIcon from "@/assets/calendar.svg?react";

import { Height } from "../Height";
import { Co2 } from "../Co2";
import { Humidity } from "../Humidity";
import { LampDistance } from "../LampDistance";
import { LightSchdl } from "../LightSchdl";
import { NightAirTemp } from "../NightAirTemp";
import { Ph } from "../Ph";
import { PotSize } from "../PotSize";
import { SmellLvl } from "../SmellLvl";
import { SolutionTemp } from "../SolutionTemp";
import { SubstrateTemp } from "../SubstrateTemp";
import { Tds } from "../Tds";
import { Temp } from "../Temp";
import { Volume } from "../Volume";
import { Training } from "../Training";

import { useFeatureFlag } from "@/hooks";

import styles from "./Statistics.module.scss";

import type { INote } from "@/interfaces";

interface IStatisticsProps {
  activeNote: INote;
}

export const Statistics: React.FC<IStatisticsProps> = ({ activeNote }) => {
  const extended = useFeatureFlag("extendedNoteFields");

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
              {activeNote.status.dayOrder} День. {activeNote.status.weekOrder}{" "}
              Неделя.
            </Typography.Title>
            <Flex vertical>
              {activeNote.status.period.toUpperCase()}
              {dayjs(activeNote.created).format("DD MMMM YYYY")}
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
            width={340}
            src={activeNote.poster}
            onClick={(e) => {
              e.stopPropagation();
            }}
          />
        )}
      </Flex>
      <Separator className={styles.separator} />
      <Typography.Paragraph>{activeNote.description}</Typography.Paragraph>
      <Separator className={styles.separator} />

      <Flex wrap className={styles.root}>
        {activeNote.status.height && (
          <Height height={activeNote.status.height.value} />
        )}
        {extended && (
          <>
            {activeNote.status.co2 && <Co2 co2={activeNote.status.co2} />}
            {activeNote.status.lampDistance && (
              <LampDistance distance={activeNote.status.lampDistance.value} />
            )}{" "}
            {activeNote.status.nightAirTemp && (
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
            )}
          </>
        )}
        {activeNote.status.humidity && (
          <Humidity humidity={activeNote.status.humidity} />
        )}

        {activeNote.status.lightSchedule && (
          <LightSchdl lightSchedule={activeNote.status.lightSchedule} />
        )}

        {activeNote.status.pH && <Ph pH={activeNote.status.pH} />}
        {activeNote.status.potSize && (
          <PotSize potSize={activeNote.status.potSize} />
        )}

        {activeNote.status.tds && <Tds tds={activeNote.status.tds} />}
        {/* {activeNote.status.temp && <Temp temp={activeNote.status.tempe} />}
        {activeNote.status.volume && (
          <Volume volume={activeNote.status.volume} />
        )} */}
      </Flex>

      {activeNote.status.techniques && (
        <div className={styles.techniques}>
          <Separator className={styles.separator}>Тренировки</Separator>
          <Flex wrap gap={12}>
            {activeNote.status.techniques.map((technique) => (
              <Training used={technique} />
            ))}
          </Flex>
        </div>
      )}
    </Flex>
  );
};
