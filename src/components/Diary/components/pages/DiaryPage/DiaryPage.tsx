import React, { useEffect } from "react";
import { useLocation, useParams } from "react-router-dom";
import { Button, List, Flex } from "antd";
import classNames from "classnames";

import { Statistics } from "../../../../Notes";

import { useAppRouter, useDiaryPage } from "@/hooks";
import { calcDayCount } from "@/utils";

import styles from "./DiaryPage.module.scss";

export const DiaryPage: React.FC = () => {
  const { diaryId, noteId } = useParams();
  const location = useLocation();
  const { diaryPage } = useDiaryPage();

  const {
    goToNotePage,
    goToCreateNotePage,

    goToDiariesPage,
  } = useAppRouter();
  const activeNoteId = noteId;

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
        <List
          size="small"
          footer={
            <Button
              block
              color="green"
              type="text"
              className={styles.addButton}
              onClick={() => goToCreateNotePage(diaryId)}
            >
              Добавить
            </Button>
          }
          className={styles.list}
          bordered
          dataSource={diaryPage?.notes || []}
          renderItem={(item, index) => {
            const firstDate = diaryPage?.created;
            const secondDate = diaryPage?.notes[index].created;
            const day = calcDayCount(firstDate, secondDate);

            console.log(
              diaryPage,
              `diaryPage?.id || "", item.id`,
              diaryPage?.id || "",
              item.id
            );

            return (
              <List.Item
                // @todo Избавиться от ? - вопросительного знака
                key={item.id}
                className={classNames(
                  styles.listItem,
                  activeNoteId === item.id && styles.active
                )}
              >
                <Statistics activeNote={item} />
                {/* <Flex gap={14}>
                  <div>{item.title}</div>
                  <div>
                    {dayjs(item.created).format(DATE_FORMAT)} - {day} День
                  </div>
                </Flex> */}
                {/* <div>
                  {item.tags?.map((tag) => (
                    <Tag color={tag.color} className={styles.tag} key={tag.id}>
                      {tag.title}
                    </Tag>
                  ))}
                </div> */}
              </List.Item>
            );
          }}
        />
      </Flex>
    </>
  );
};
