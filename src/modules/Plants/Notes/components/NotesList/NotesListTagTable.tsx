import React from "react";


import {
  CalendarOutlined,
  ExperimentOutlined,
  RiseOutlined,
  FireOutlined,
  CheckCircleOutlined,
} from "@ant-design/icons";
import { Flex, Tag, Typography } from "antd";
import dayjs from "dayjs";

import {
  HeightTag,
  HumidityTag,
  LightScheduleTag,
  TemperatureTag,
} from "./CharacteristicTags";
import { ENotesListTagFilter } from "./NotesListTagFilter";
import styles from "./NotesListTagTable.module.scss";
import { WateringCard } from "./WateringCard/WateringCard";

import type { TNotesListTagFilter } from "./NotesListTagFilter";
import type { INote } from "@/interfaces";

import { PeriodTag } from "@/core/components/atoms";
import { DATE_FORMAT, periodTranslations } from "@/core/constants";
import { EPeriod, ETrainingType } from "@/core/enums";

const techniqueTranslations: Record<string, string> = {
  [ETrainingType.DEFOLIATION]: "Подрезка",
  [ETrainingType.FIMMING]: "Фиминг",
  [ETrainingType.HST]: "HST",
  [ETrainingType.LST]: "LST",
  [ETrainingType.MAINLAINING]: "Мейнлейнинг",
  [ETrainingType.PERIOD1212]: "12-12",
  [ETrainingType.SCROG]: "SCROG",
  [ETrainingType.SOG]: "SOG",
  [ETrainingType.TOPPING]: "Topping",
};

const periodIcons: Record<EPeriod, React.ReactNode> = {
  [EPeriod.GERM]: <ExperimentOutlined />,
  [EPeriod.VEGA]: <RiseOutlined />,
  [EPeriod.BLOOM]: <FireOutlined />,
  [EPeriod.HARVEST]: <CheckCircleOutlined />,
};

interface INotesListTagTableProps {
  notes: INote[];
  activeFilters?: TNotesListTagFilter[];
}

/**
 * Таблица с тегами: день/неделя, дата+период, характеристики (рост, влажность, свет, температура),
 * техники, поливы (компот/дренаж + удобрения).
 * См. frontend/docs/notes-list-views.md
 */
export const NotesListTagTable: React.FC<INotesListTagTableProps> = ({
  notes,
  activeFilters = [],
}) => {
  const dataActive = activeFilters.length
    ? { "data-active-filters": activeFilters.join(" ") }
    : {};

  return (
    <div className={styles.notesListTagTable} {...dataActive}>
      <Flex vertical gap={8}>
      {notes?.map(note => (
        <Flex
          key={note.id}
          align="center"
          gap={8}
          wrap="wrap"
          style={{
            padding: "8px 12px",
            background: "#fff",
            borderRadius: 6,
            border: "1px solid #f0f0f0",
          }}
        >
          {note.title && (
            <Typography.Text style={{ fontSize: 14 }}>{note.title}</Typography.Text>
          )}

          {(note.dayOrder != null || note.weekOrder != null || note.dayDate || note.period) && (
            <span
              className={`${styles.tagBlock} ${styles.tagBlockDate}`}
              data-filter={ENotesListTagFilter.TEMP}
            >
              <span className={styles.tagBlockLabel}>Дата</span>
              {note.period && (
                <span className={styles.tagBlockIcon}>
                  {periodIcons[note.period as EPeriod] ?? <CalendarOutlined />}
                </span>
              )}
              {note.dayOrder != null && <Tag>{note.dayOrder} День</Tag>}
              {note.weekOrder != null && <Tag>{note.weekOrder} Неделя</Tag>}
              {note.dayDate && (
                <Typography.Text type="secondary" style={{ fontSize: 12 }}>
                  {dayjs(note.dayDate).format(DATE_FORMAT)}
                </Typography.Text>
              )}
              {note.period && (
                <PeriodTag color={note.period as EPeriod}>
                  {periodTranslations[note.period as EPeriod] || note.period}
                </PeriodTag>
              )}
            </span>
          )}

          {(note.height != null ||
            note.humidity != null ||
            note.lightSchedule != null ||
            note.temperature != null) && (
            <span
              className={styles.tagBlock}
              data-filter={ENotesListTagFilter.CHARACTERISTICS}
            >
              <span className={styles.tagBlockLabel}>Характеристики</span>
              {note.height != null && (
                <span data-filter={ENotesListTagFilter.TEMP} data-characteristic="height">
                  <HeightTag value={note.height} />
                </span>
              )}
              {note.humidity != null && (
                <span
                  data-characteristic="humidity"
                  data-filter={ENotesListTagFilter.HUMIDITY_TEMPERATURE}
                >
                  <HumidityTag value={note.humidity} />
                </span>
              )}
              {note.lightSchedule != null && (
                <span data-filter={ENotesListTagFilter.TEMP} data-characteristic="light">
                  <LightScheduleTag value={note.lightSchedule} />
                </span>
              )}
              {note.temperature != null && (
                <span
                  data-characteristic="temperature"
                  data-filter={ENotesListTagFilter.HUMIDITY_TEMPERATURE}
                >
                  <TemperatureTag value={note.temperature} />
                </span>
              )}
            </span>
          )}

          {note.techniques?.length ? (
            <span
              className={styles.tagBlock}
              data-filter={ENotesListTagFilter.TECHNIQUES}
            >
              <span className={styles.tagBlockLabel}>Техники выращивания</span>
              {note.techniques.map(t => (
                <Tag key={t} className={styles.techniqueTag}>
                  {techniqueTranslations[t] ?? t}
                </Tag>
              ))}
            </span>
          ) : null}

          {note.watering?.length ? (
            <span
              className={styles.wateringsBlock}
              data-filter={ENotesListTagFilter.WATERINGS}
            >
              <span className={styles.tagBlockLabel}>Поливы</span>
              <span data-filter={ENotesListTagFilter.TEMP}>
                <Tag className={styles.fertilizerTag}>Удобрения</Tag>
              </span>
              {note.watering.map((w, i) => (
                <span key={w.id ?? i} className={styles.wateringItem}>
                  <WateringCard
                    watering={w}
                    dataFilterTemp={ENotesListTagFilter.TEMP}
                  />
                </span>
              ))}
            </span>
          ) : null}
        </Flex>
      ))}
      </Flex>
    </div>
  );
};
