import React from "react";

import { Collapse, Flex, Typography, type CollapseProps } from "antd";
import dayjs from "dayjs";


import styles from "./NotesList.module.scss";

import type { INote } from "@/interfaces";

import { PeriodTag } from "@/core/components/atoms";
import { DATE_FORMAT, periodTranslations } from "@/core/constants";
import { EPeriod } from "@/core/enums";
import { Statistics } from "@/modules/Plants/Note/components";

interface INotesListDefaultProps {
  notes: INote[];
}

export const NotesListDefault: React.FC<INotesListDefaultProps> = ({ notes }) => {
  const items: CollapseProps["items"] = notes?.map(note => ({
    key: note.id,
    label: (
      <Flex vertical gap={4}>
        <Flex justify="space-between" align="center" wrap="wrap" gap={8}>
          {note.title && <Typography.Text>{note.title}</Typography.Text>}
        </Flex>
        <Flex gap={4} align="center">
          <div>
            <Typography.Text style={{ fontSize: 12 }}>
              {note.dayOrder ? note.dayOrder + " День." : ""}
            </Typography.Text>
            <Typography.Text style={{ fontSize: 12 }}>
              {note.weekOrder ? note.weekOrder + " Неделя." : ""}
            </Typography.Text>
          </div>
          {note.dayDate && (
            <Typography.Text type="secondary" style={{ fontSize: 12 }}>
              {dayjs(note.dayDate).format(DATE_FORMAT)}
            </Typography.Text>
          )}
          {note.period && (
            <Typography.Text>
              {note.period ? (
                <PeriodTag color={note.period as EPeriod}>
                  {periodTranslations[note.period as EPeriod] || note.period}
                </PeriodTag>
              ) : (
                ""
              )}
            </Typography.Text>
          )}
        </Flex>
      </Flex>
    ),
    children: <Statistics activeNote={note} />,
    className: styles.collapseItem,
  }));

  return <Collapse size="small" className={styles.collapse} items={items} />;
};
