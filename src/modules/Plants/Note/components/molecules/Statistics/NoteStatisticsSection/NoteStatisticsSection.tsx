import React from "react";

import { Flex } from "antd";

import { Height } from "../Height";
import { Humidity } from "../Humidity";
import { LightSchdl } from "../LightSchdl";
import { Temp } from "../Temp";

import styles from "./NoteStatisticsSection.module.scss";

import type { INote } from "@/interfaces";

import { Separator } from "@/modules/Plants/Note/components";

interface INoteStatisticsSectionProps {
  note: INote;
}

export const NoteStatisticsSection: React.FC<INoteStatisticsSectionProps> = ({ note }) => {
  const statisticsShown = !!(note.height || note.humidity || note.temperature);

  if (!statisticsShown) {
    return null;
  }

  return (
    <Flex style={{ padding: "0.25rem 0.85rem" }} vertical>
      <Separator className={styles.separator}>Статистика</Separator>
      <Flex wrap className={styles.root}>
        {note.height && <Height height={note.height} />}
        {note.humidity && <Humidity humidity={note.humidity} />}
        {note.lightSchedule && <LightSchdl lightSchedule={note.lightSchedule} />}
        {note.temperature?.value && <Temp temp={note.temperature} />}
      </Flex>
    </Flex>
  );
};
