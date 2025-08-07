import React from "react";
import { NavLink } from "react-router-dom";
import { Button, Card, Skeleton } from "antd";
import classNames from "classnames";
import { FileAddFilled } from "@ant-design/icons";
import dayjs from "dayjs";

import { DATE_FORMAT } from "@/constants";
import { buildUpPlantPageUrl, countTags } from "@/utils";
import { useAppRouter, usePlants } from "@/hooks";

import css from "./PlantsPage.module.scss";

const CONTAINER_WIDTH = 640;

const PlantsLoading: React.FC = () => {
  const items = new Array(3).fill(null);

  return (
    <div>
      {items.map((item, index) => (
        <Skeleton.Node
          key={index}
          className={classNames(css.cardSkeleton, css.plantItem)}
          style={{
            height: "160px",
          }}
        />
      ))}
    </div>
  );
};

export const PlantsPage = () => {
  const { plants, isLoading } = usePlants();
  const { goToCreatePlantPage } = useAppRouter();

  return (
    <div
      style={{
        margin: "0 auto",
        width: CONTAINER_WIDTH + "px",
      }}
    >
      <div
        style={{
          marginBottom: "16px",
        }}
      >
        <Button icon={<FileAddFilled />} onClick={goToCreatePlantPage}>
          Добавить
        </Button>
      </div>
      {isLoading && <PlantsLoading />}
      {!isLoading &&
        plants?.map((plant) => {
          const tags = countTags(plant);

          return (
            <div className={css.plantItem} key={plant.id}>
              <NavLink to={buildUpPlantPageUrl(plant.id)}>
                <Card
                  title={plant.title}
                  style={{
                    cursor: "pointer",
                  }}
                >
                  <div>{plant.title}</div>
                  <div>{dayjs(plant.created).format(DATE_FORMAT)}</div>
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
  );
};
