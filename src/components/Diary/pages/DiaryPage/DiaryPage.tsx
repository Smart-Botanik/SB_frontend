import React, { useEffect } from "react";
import { useLocation, useParams } from "react-router-dom";
import { Button, List, Tag, Breadcrumb, Flex } from "antd";
import classNames from "classnames";
import dayjs from "dayjs";

import { NoteForm } from "@/organisms";
import { DiaryForm } from "../../organisms";

import { useAppRouter, useDiaryPage } from "@/hooks";
import { calcDayCount } from "@/utils";
import { DATE_FORMAT } from "@/constants";
import { matchDiaryPage, matchNotePage } from "@/utils";

import styles from "./DiaryPage.module.scss";

export const DiaryPage: React.FC = () => {
  const { diaryId, noteId } = useParams();
  const location = useLocation();
  const { diaryPage } = useDiaryPage();

  const {
    goToNotePage,
    goToCreateNotePage,
    goToViewDiaryPage,
    goToDiariesPage,
  } = useAppRouter();
  const activeNoteId = noteId;
  const isDiaryPage = matchDiaryPage(location.pathname);
  const isNotePage = matchNotePage(location.pathname);

  useEffect(() => {
    if (!diaryId) {
      goToDiariesPage();
    }
  }, [diaryId, goToDiariesPage]);

  return (
    <>
      <Breadcrumb
        className={styles.breadCrumps}
        items={[
          {
            title: "Список растений",
            onClick: (e) => {
              e.preventDefault();
              goToDiariesPage();
            },
            href: "",
          },
          {
            title: diaryPage?.title,
            onClick: (e) => {
              e.preventDefault();
              goToViewDiaryPage();
            },
            href: "",
          },
        ]}
      />
      <Flex vertical>
        {isDiaryPage && <DiaryForm />}
        {isNotePage && <NoteForm />}
        <List
          size="small"
          footer={
            <Button
              block
              color="green"
              type="text"
              className={styles.addButton}
              onClick={() => goToCreateNotePage()}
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

            return (
              <List.Item
                // @todo Избавиться от ? - вопросительного знака
                onClick={() => goToNotePage(diaryPage?.id || "", item.id)}
                key={item.id}
                className={classNames(
                  styles.listItem,
                  activeNoteId === item.id && styles.active
                )}
              >
                <Flex gap={14}>
                  <div>{item.title}</div>
                  <div>
                    {dayjs(item.created).format(DATE_FORMAT)} - {day} День
                  </div>
                </Flex>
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
