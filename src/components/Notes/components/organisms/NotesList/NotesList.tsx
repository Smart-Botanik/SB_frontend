import React from "react";
import {
  Button,
  Collapse,
  Flex,
  Pagination,
  Typography,
  type CollapseProps,
} from "antd";
import { PlusOutlined } from "@ant-design/icons";

import { PeriodTag } from "@/atoms";
import { Statistics } from "../../molecules";

import { useNotes } from "@/hooks";

import styles from "./NotesList.module.scss";

interface INotesListProps {
  diaryId?: string;

  onAdd?: () => void;
}

export const NotesList: React.FC<INotesListProps> = ({
  diaryId = "",
  onAdd,
}) => {
  const { page, notes, isLoading, total, setPage } = useNotes(diaryId);

  const items: CollapseProps["items"] = notes?.map((note) => ({
    label: (
      <Flex gap={12}>
        <Typography.Text>
          {note.status.dayOrder ? note.status.dayOrder + " День" : ""}
        </Typography.Text>
        <Typography.Text>
          {note.status.weekOrder ? note.status.weekOrder + " Неделя" : ""}
        </Typography.Text>
        <Typography.Text>
          {note.status.period ? <PeriodTag color={note.status.period} /> : ""}
        </Typography.Text>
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
        <Button size="small" icon={<PlusOutlined />} onClick={onAdd}>
          Добавить новую запись
        </Button>
      </Flex>
      <Collapse size="small" className={styles.collapse} items={items} />;
      <Flex justify="end">
        <Pagination
          size="small"
          current={page}
          total={total}
          onChange={setPage}
        />
      </Flex>
    </Flex>
  );
};
