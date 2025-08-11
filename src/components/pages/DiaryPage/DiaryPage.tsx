import React, { useEffect } from "react";
import { useLocation, useParams } from "react-router-dom";
import { Button, Col, Row, List, Tag, Breadcrumb } from "antd";
import classNames from "classnames";
import dayjs from "dayjs";

import { NoteForm, DiaryForm } from "@/organisms";
import { AppLayout } from "@/templates";

import { useAppRouter, useDiary } from "@/hooks";
import { calcDayCount } from "@/utils";
import { DATE_FORMAT } from "@/constants";
import { matchDiaryPage, matchNotePage } from "@/utils";

import styles from "./DiaryPage.module.scss";

export const DiaryPage: React.FC = () => {
  const { diaryId, noteId } = useParams();
  const location = useLocation();
  const { diary } = useDiary();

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
    <AppLayout>
      <Breadcrumb
        style={{
          padding: "0 8px 8px",
        }}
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
            title: diary?.title,
            onClick: (e) => {
              e.preventDefault();
              goToViewDiaryPage();
            },
            href: "",
          },
        ]}
      />
      <Row gutter={[20, 0]}>
        <Col span={7} className={styles.sideBarWrapper}>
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
            dataSource={diary?.notes || []}
            renderItem={(item, index) => {
              const firstDate = diary?.created;
              const secondDate = diary?.notes[index].created;
              const day = calcDayCount(firstDate, secondDate);

              return (
                <List.Item
                  // @todo Избавиться от ? - вопросительного знака
                  onClick={() => goToNotePage(diary?.id || "", item.id)}
                  key={item.id}
                  className={classNames(
                    styles.listItem,
                    activeNoteId === item.id && styles.active
                  )}
                >
                  <div>{item.title}</div>
                  <div>
                    {dayjs(item.created).format(DATE_FORMAT)} - {day} День
                  </div>
                  <div>
                    {item.tags?.map((tag) => (
                      <Tag
                        color={tag.color}
                        className={styles.tag}
                        key={tag.id}
                      >
                        {tag.title}
                      </Tag>
                    ))}
                  </div>
                </List.Item>
              );
            }}
          />
        </Col>
        <Col span={15}>
          {isDiaryPage && <DiaryForm />}
          {isNotePage && <NoteForm />}
        </Col>
      </Row>
    </AppLayout>
  );
};
