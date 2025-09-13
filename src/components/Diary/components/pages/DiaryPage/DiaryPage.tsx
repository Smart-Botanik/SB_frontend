import React, { useEffect } from "react";
import { useLocation, useParams } from "react-router-dom";
import {
  Button,
  List,
  Flex,
  type CollapseProps,
  Collapse,
  Typography,
  Pagination,
} from "antd";
import classNames from "classnames";

import { PeriodTag } from "@/atoms";
import { Statistics } from "../../../../Notes";

import { useAppRouter, useDiaryPage } from "@/hooks";
import { calcDayCount } from "@/utils";

import styles from "./DiaryPage.module.scss";

export const DiaryPage: React.FC = () => {
  const { diaryId, noteId } = useParams();
  const { diaryPage } = useDiaryPage();

  const {
    goToCreateNotePage,

    goToDiariesPage,
  } = useAppRouter();
  const activeNoteId = noteId;

  const items: CollapseProps["items"] = diaryPage?.notes.map((note) => ({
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

  useEffect(() => {
    if (!diaryId) {
      goToDiariesPage();
    }
  }, [diaryId, goToDiariesPage]);

  return (
    <>
      <Flex vertical>
        <Flex justify="space-between">
          {/* {diaryPage?.description && (
              <>
                <Typography.Paragraph className={styles.description}>
                  {diaryPage?.description}
                </Typography.Paragraph>
                <Divider />
              </>
            )} */}
        </Flex>
        <Flex vertical gap={8}>
          <Flex justify="end">
            <Pagination size="small" total={50} />
          </Flex>
          <Collapse size="small" className={styles.collapse} items={items} />
        </Flex>
        {/* <List
          // size="small"
          // footer={
          //   <Button
          //     block
          //     color="green"
          //     type="text"
          //     className={styles.addButton}
          //     onClick={() => goToCreateNotePage(diaryId)}
          //   >
          //     Добавить
          //   </Button>
          // }
          // className={styles.list}
          // bordered
          // dataSource={diaryPage?.notes || []}
          // renderItem={(item, index) => {
          //   const firstDate = diaryPage?.created;
          //   const secondDate = diaryPage?.notes[index].created;
          //   const day = calcDayCount(firstDate, secondDate);

          //   return (
          //     <List.Item
          //       // @todo Избавиться от ? - вопросительного знака
          //       key={item.id}
          //       className={classNames(
          //         styles.listItem,
          //         activeNoteId === item.id && styles.active
          //       )}
          //     >
          //       <div
          //         style={{
          //           width: "100%",
          //         }}
          //       >
          //         <Statistics activeNote={item} />
                   <Flex gap={14}>
                  <div>{item.title}</div>
                  <div>
                    {dayjs(item.created).format(DATE_FORMAT)} - {day} День
                  </div>
                </Flex>
                   <div>
                  {item.tags?.map((tag) => (
                    <Tag color={tag.color} className={styles.tag} key={tag.id}>
                      {tag.title}
                    </Tag>
                  ))}
                </div>
          //       </div>
          //     </List.Item>
          //   );
          // }}
        /> */}
      </Flex>
    </>
  );
};
