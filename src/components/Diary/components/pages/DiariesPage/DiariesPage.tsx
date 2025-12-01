import React from "react";

import { NavLink } from "react-router-dom";

import { FileAddFilled } from "@ant-design/icons";
import { Button, Card, Skeleton, Image, Flex, Pagination } from "antd";
import classNames from "classnames";
import dayjs from "dayjs";

import { useDiaries } from "../../../hooks";

import styles from "./DiariesPage.module.scss";

import posterDefaultUrl from "@/assets/diary_default.png";
import { useAppRouter } from "@/hooks";
import { buildUpDiaryPageUrl } from "@/utils";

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
  const { diaries, isLoading, pagination, setPage } = useDiaries();
  const { goToCreateDiaryPage } = useAppRouter();

  console.log("diaries - isLoading - rest", diaries);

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
          diaries?.map(diary => {
            return (
              <div className={styles.diaryItem} key={diary.id}>
                <NavLink to={buildUpDiaryPageUrl(diary.id)}>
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

                      <div>{diary.description} </div>

                      <Flex gap={4} justify="center">
                        {diary.plants.slice(0, 3).map((plant, index, array) => (
                          <Flex align="center" justify="center" gap={4} key={plant.id}>
                            <img
                              className={styles.breaderLogo}
                              src={plant.avatar?.url}
                              alt={"diary poster - #" + index}
                            />
                            <span>
                              {plant.name} {index < array.length - 1 ? "," : ""}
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
            onChange={setPage}
          />
        </Flex>
      </div>
    </div>
  );
};
