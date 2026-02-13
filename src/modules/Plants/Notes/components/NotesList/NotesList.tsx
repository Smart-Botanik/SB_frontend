import React from "react";

import dayjs from "dayjs";

import { PlusOutlined } from "@ant-design/icons";
import { Collapse, Flex, Pagination, Typography, type CollapseProps } from "antd";

import { useNotes } from "../../hooks";

import styles from "./NotesList.module.scss";

import { PeriodTag } from "@/core/components/atoms";
import { DashedButton } from "@/core/components/molecules";
import { DATE_FORMAT, periodTranslations } from "@/core/constants";
import { EPeriod } from "@/core/enums";
import { Statistics } from "@/modules/Plants/Note/components";

interface INotesListProps {
  plantId?: string;

  onAdd?: () => void;
}

export const NotesList: React.FC<INotesListProps> = ({ plantId = "", onAdd }) => {
  const { notes, isLoading, pagination, setPage } = useNotes(plantId);

  // console.log("note", note);

  const items: CollapseProps["items"] = notes?.map(note => ({
    key: note.id,
    label: (
      <Flex vertical gap={4}>
        <Flex justify="space-between" align="center" wrap="wrap" gap={8}>
          {note.title && <Typography.Text>{note.title}</Typography.Text>}
        </Flex>
        <Flex gap={4} align="center">
          <div>
            <Typography.Text
              style={{
                fontSize: 12,
              }}
            >
              {note.dayOrder ? note.dayOrder + " День." : ""}
            </Typography.Text>
            <Typography.Text
              style={{
                fontSize: 12,
              }}
            >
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
    // @todo Переименовать Statistics?
    children: <Statistics activeNote={note} />,
    className: styles.collapseItem,
  }));

  return (
    <Flex vertical gap={10}>
      {isLoading && "isLoading"}
      <Flex justify="end" align="center">
        <DashedButton id="add-note-button" icon={<PlusOutlined />} onClick={onAdd}>
          Добавить новую запись
        </DashedButton>
      </Flex>
      <Collapse size="small" className={styles.collapse} items={items} />
      <Flex justify="end">
        <Pagination
          size="small"
          current={pagination?.page}
          total={pagination?.total}
          onChange={setPage}
        />
      </Flex>
    </Flex>
  );
};
