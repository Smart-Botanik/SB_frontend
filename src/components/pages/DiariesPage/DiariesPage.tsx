import React from "react";

import { NavLink } from "react-router-dom";

import { FileAddFilled } from "@ant-design/icons";
import { Button, Card, Skeleton, Image, Flex, Pagination } from "antd";
import classNames from "classnames";
import dayjs from "dayjs";

import styles from "./DiariesPage.module.scss";

import posterMockUrl from "@/assets/poster_mock.jpg";
import seedBankMock from "@/assets/seedBankAvatars/00seeds.png";
import { DATE_FORMAT } from "@/constants";
import { useAppRouter, useDiaries } from "@/hooks";
import { buildUpDiaryPageUrl, countTags } from "@/utils";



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
  const { diaries, isLoading, page, setPage } = useDiaries();
  const { goToCreateDiaryPage } = useAppRouter();

  // console.log("diaries - isLoading - rest", diaries, isLoading, rest);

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
          diaries?.map((diary, i) => {
            // const tags = diary ? countTags(diary) : [];

            return (
              <div className={styles.diaryItem} key={diary.id}>
                <NavLink to={buildUpDiaryPageUrl(diary.id)}>
                  <Card
                    title={diary.title}
                    variant="borderless"
                    hoverable
                    // style={{
                    //   cursor: "pointer",
                    // }}
                  >
                    <div>
                      <Flex vertical>
                        <span className={styles.date}>
                          {dayjs(diary.created).format("MMMM YYYY")}
                        </span>
                        <Image
                          className={styles.image}
                          src={posterMockUrl}
                          alt="diary poster"
                          preview={false}
                        />
                      </Flex>

                      <div>{diary.description} </div>

                      <Flex align="center" justify="center" vertical gap={4}>
                        <div>
                          <img
                            className={styles.breaderLogo}
                            src={seedBankMock}
                            alt={"diary poster - #" + i}
                          />
                          <span>00 seeds</span>
                        </div>
                      </Flex>
                    </div>
                  </Card>
                </NavLink>
              </div>
            );
          })}

        <Pagination current={page} total={10} size="small" onChange={setPage} />
      </div>
    </div>
  );
};
