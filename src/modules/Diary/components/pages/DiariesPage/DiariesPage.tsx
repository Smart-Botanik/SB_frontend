import React from "react";

import { NavLink } from "react-router-dom";

import { FileAddFilled } from "@ant-design/icons";
import { Button, Card, Skeleton, Image, Flex, Pagination } from "antd";
import classNames from "classnames";
import dayjs from "dayjs";

import styles from "./DiariesPage.module.scss";

import posterDefaultUrl from "@/assets/diary_default.png";
import { useAppRouter } from "@/core/hooks";
import { routes } from "@/core/routing/routes";
import { useDiaries } from "@/modules/Diary/hooks";

const DiariesLoading: React.FC = () => {
  const items = new Array(3).fill(null);

  return (
    <div className={styles.page}>
      {items.map((item, index) => (
        <Skeleton.Node
          key={index}
          className={classNames(styles.cardSkeleton, styles.diaryItem)}
          style={{
            height: "160px",
            width: "100%",
          }}
        />
      ))}
    </div>
  );
};

export const DiariesPage = () => {
  const { diaries, isLoading, pagination, setPage } = useDiaries();
  const { goToCreateDiaryPage } = useAppRouter();

  return (
    <div>
      <div className={styles.addBtnWrapper}>
        <Button
          color="green"
          variant="solid"
          id="add-diary-btn"
          icon={<FileAddFilled />}
          onClick={goToCreateDiaryPage}
        >
          Добавить
        </Button>
      </div>
      {isLoading && <DiariesLoading />}
      <div className={styles.listWrapper}>
        {!isLoading &&
          diaries?.map(diary => {
            return (
              <div className={styles.diaryItem} key={diary.id}>
                <NavLink to={routes.diary(diary.id)}>
                  <Card title={diary.title} variant="borderless" hoverable>
                    <div>
                      <Flex vertical>
                        <span className={styles.date}>
                          {dayjs(diary.createdAt).format("MMMM YYYY")}
                        </span>
                        <Image
                          className={styles.image}
                          src={diary.poster?.url || posterDefaultUrl}
                          alt="diary poster"
                          preview={false}
                        />
                      </Flex>

                      <div className={styles.description}>{diary.description} </div>

                      <Flex gap={4} justify="center" vertical>
                        {diary.plants.map((plant, index, array) => (
                          <Flex align="center" justify="center" gap={4} key={plant.id}>
                            <img
                              className={styles.breaderLogo}
                              src={plant.product?.avatar.url}
                              alt={"diary poster - #" + index}
                            />
                            <span>
                              {plant.product?.name} {index < array.length - 1 ? "," : ""}
                            </span>
                          </Flex>
                        ))}
                      </Flex>
                    </div>
                  </Card>
                </NavLink>
              </div>
            );
          })}

        <Flex justify="end">
          <Pagination
            pageSize={pagination.pageSize}
            current={pagination.page}
            total={pagination.total}
            size="small"
            showSizeChanger={false}
            onChange={setPage}
          />
        </Flex>
      </div>
    </div>
  );
};
