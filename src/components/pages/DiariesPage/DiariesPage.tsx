import React from "react";
import { NavLink } from "react-router-dom";
import { Button, Card, Skeleton } from "antd";
import classNames from "classnames";
import { FileAddFilled } from "@ant-design/icons";
import dayjs from "dayjs";

import { DATE_FORMAT } from "@/constants";
import { buildUpDiaryPageUrl, countTags } from "@/utils";
import { useAppRouter, useDiaries } from "@/hooks";

import styles from "./DiariesPage.module.scss";

const DiariesLoading: React.FC = () => {
  const items = new Array(3).fill(null);

  return (
    <div>
      {items.map((item, index) => (
        <Skeleton.Node
          key={index}
          className={classNames(styles.cardSkeleton, styles.diaryItem)}
          style={{
            height: "160px",
          }}
        />
      ))}
    </div>
  );
};

export const DiariesPage = () => {
  const { diaries, isLoading } = useDiaries();
  const { goToCreateDiaryPage } = useAppRouter();

  return (
    <div>
      <div className={styles.addBtnWrapper}>
        <Button
          color="green"
          variant="solid"
          icon={<FileAddFilled />}
          onClick={goToCreateDiaryPage}
        >
          Добавить
        </Button>
      </div>
      {isLoading && <DiariesLoading />}
      <div className={styles.listWrapper}>
        {!isLoading &&
          diaries?.map((diary) => {
            const tags = countTags(diary);

            return (
              <div className={styles.diaryItem} key={diary.id}>
                <NavLink to={buildUpDiaryPageUrl(diary.id)}>
                  <Card
                    title={diary.title}
                    style={{
                      cursor: "pointer",
                    }}
                  >
                    <div>{diary.title}</div>
                    <div>{dayjs(diary.created).format(DATE_FORMAT)}</div>
                    <div
                      style={{
                        display: "flex",
                        flexWrap: "wrap",
                      }}
                    >
                      {/* {tags.map((tag) => (
                      <div
                        style={{
                          marginBottom: "8px",
                        }}
                      >
                        <Tag color={tag.color}>{tag.title}</Tag>
                      </div>
                    ))} */}
                    </div>
                  </Card>
                </NavLink>
              </div>
            );
          })}
      </div>
    </div>
  );
};
